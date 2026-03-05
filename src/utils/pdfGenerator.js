import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { DAYS_OF_WEEK, TIME_SLOTS } from './constants';

/* --------------------------------------------
   Conversión de colores HEX → RGB
---------------------------------------------*/
const hexToRgb = (hex) => {
  if (!hex) return [245, 245, 245];
  hex = hex.replace('#', '');
  
  // Validar que sea un hex válido
  if (hex.length !== 6) return [245, 245, 245];
  
  return [
    parseInt(hex.substring(0, 2), 16),
    parseInt(hex.substring(2, 4), 16),
    parseInt(hex.substring(4, 6), 16)
  ];
};

const getContrastTextColor = (bg) => {
  const [r, g, b] = bg;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? [40, 40, 40] : [255, 255, 255];
};

/* ============================================================
   GENERAR PDF INDIVIDUAL - VERSIÓN CORREGIDA
============================================================ */
export const generateSchedulePDF = (scheduleData, teacherName) => {
  try {
    // Validaciones iniciales
    if (!scheduleData?.grid) {
      console.error("No hay datos para generar PDF");
      alert("Error: No hay datos de horario para generar el PDF");
      return;
    }

    if (!teacherName || teacherName.trim() === '') {
      teacherName = 'Profesor';
    }

    // Crear documento
    const doc = new jsPDF('landscape', 'mm', 'a4');
    const utsGreen = [85, 107, 47];

    // ----- Título -----
    doc.setFontSize(18);
    doc.setTextColor(...utsGreen);
    doc.text('Sistema de Horarios - UTS', 15, 15);

    doc.setFontSize(14);
    doc.setTextColor(60, 60, 60);
    doc.text(`Horario de: ${teacherName}`, 15, 25);

    doc.setFontSize(10);
    doc.setTextColor(80, 80, 80);
    doc.text(`Generado: ${new Date().toLocaleDateString('es-CO')}`, 15, 32);

    // ------------------------------------------
    // Armamos headers y rows
    // ------------------------------------------
    const headers = ['Hora', ...DAYS_OF_WEEK.map(d => d.label)];
    const rows = [];
    const activityMap = {};

    TIME_SLOTS.forEach((slot, rowIndex) => {
      const row = [`${slot.start}\n${slot.end}`];

      DAYS_OF_WEEK.forEach((day, colIndex) => {
        const act = scheduleData.grid?.[day.id]?.[slot.moment];

        if (act) {
          activityMap[`${rowIndex}-${colIndex + 1}`] = act;
          
          // Construir texto de celda con validación
          const cellText = [
            act.activityName || act.name || 'Actividad',
            act.group ? `Grupo: ${act.group}` : '',
            act.convention || '',
            act.mission || ''
          ]
            .filter(Boolean)
            .join('\n');
          
          row.push(cellText);
        } else {
          row.push('—');
        }
      });

      rows.push(row);
    });

    // Configuración de autoTable
    autoTable(doc, {
      startY: 40,
      head: [headers],
      body: rows,
      theme: 'grid',
      
      styles: {
        fontSize: 7,
        cellPadding: 2,
        lineWidth: 0.2,
        lineColor: [200, 200, 200],
        overflow: 'linebreak',
        valign: 'middle',
        halign: 'center',
        minCellHeight: 12, // Altura mínima fija
        cellWidth: 'auto'
      },
      
      headStyles: {
        fillColor: utsGreen,
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 8,
        minCellHeight: 8
      },
      
      columnStyles: {
        0: { 
          cellWidth: 22, 
          fontStyle: 'bold',
          halign: 'center',
          valign: 'middle'
        }
      },
      
      // Evitar saltos de página en medio de las filas
      pageBreak: 'auto',
      rowPageBreak: 'avoid', // CLAVE: evitar que las filas se dividan
      tableWidth: 'auto',
      showHead: 'everyPage', // Mostrar encabezados en cada página

      /* -------------------------------------------------------
         Dibujo personalizado de celdas con bloques de color
      --------------------------------------------------------*/
      willDrawCell: (data) => {
        // Evitar que autoTable dibuje el texto en celdas con actividades
        if (data.section === 'body' && data.column.index !== 0) {
          const key = `${data.row.index}-${data.column.index}`;
          if (activityMap[key]) {
            data.cell.text = []; // Limpiar texto para que no lo dibuje autoTable
          }
        }
        
        // Forzar altura fija para evitar saltos de página
        if (data.section === 'body') {
          data.cell.styles.minCellHeight = 12;
        }
      },

      didDrawCell: (data) => {
        // Solo procesar celdas del cuerpo (no headers ni columna de hora)
        if (data.section !== 'body' || data.column.index === 0) return;

        const key = `${data.row.index}-${data.column.index}`;
        const activity = activityMap[key];
        
        if (!activity) return;

        try {
          const margin = 1.5;
          const x = data.cell.x + margin;
          const y = data.cell.y + margin;
          const w = data.cell.width - margin * 2;
          const h = data.cell.height - margin * 2;

          // Validar dimensiones
          if (w <= 0 || h <= 0) return;

          // Fondo del bloque
          const bg = hexToRgb(activity.color);
          doc.setFillColor(...bg);
          doc.rect(x, y, w, h, 'F');

          // Texto con color contrastante
          const textColor = getContrastTextColor(bg);
          doc.setTextColor(...textColor);
          doc.setFontSize(7);

          // Construir el texto de la actividad
          const textLines = [
            activity.activityName || activity.name || 'Actividad',
            activity.group ? `Grupo: ${activity.group}` : '',
            activity.convention || '',
            activity.mission || ''
          ].filter(Boolean);

          const tx = x + 1.5;
          const ty = y + 3.5;
          const lh = 3;

          // Dibujar cada línea
          textLines.forEach((line, i) => {
            if (line && typeof line === 'string' && line.trim() !== '') {
              const maxWidth = w - 3;
              const truncated = doc.splitTextToSize(line, maxWidth);
              if (truncated[0]) {
                doc.text(truncated[0], tx, ty + (i * lh));
              }
            }
          });

          // Redibujar bordes para que no se pierdan
          doc.setDrawColor(200, 200, 200);
          doc.setLineWidth(0.2);
          doc.rect(data.cell.x, data.cell.y, data.cell.width, data.cell.height, 'S');
          
        } catch (cellError) {
          console.warn('Error dibujando celda:', cellError);
          // Continuar con las demás celdas
        }
      },

      margin: { top: 40, left: 10, right: 10, bottom: 15 },
      
      // Repetir encabezados en cada página nueva
      didDrawPage: (data) => {
        // Agregar título en cada página nueva
        if (data.pageNumber > 1) {
          doc.setFontSize(12);
          doc.setTextColor(...utsGreen);
          doc.text(`Horario de: ${teacherName} (continuación)`, 15, 15);
        }
      }
    });

    // Pie de página
    const pages = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pages; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(
        `Página ${i} de ${pages}`,
        doc.internal.pageSize.width / 2,
        doc.internal.pageSize.height - 10,
        { align: 'center' }
      );
    }

    // Guardar con nombre seguro
    const safeName = teacherName.replace(/[^a-zA-Z0-9]/g, '_');
    const fileName = `${safeName}_horario.pdf`;
    
    doc.save(fileName);
    console.log('PDF generado exitosamente:', fileName);
    
  } catch (error) {
    console.error('Error al generar PDF individual:', error);
    alert(`Error al generar el PDF: ${error.message || 'Error desconocido'}`);
  }
};

/* ============================================================
   FUNCIÓN 2: Generar PDF de comparación de horarios
============================================================ */
export const generateComparisonPDF = (teachers, schedules, fullSchedules = [], isFiltered = false) => {
  try {
    // Validaciones
    if (!teachers || teachers.length === 0) {
      alert('Error: No hay profesores para comparar');
      return;
    }

    if (!schedules || schedules.length === 0) {
      alert('Error: No hay horarios para comparar');
      return;
    }

    const doc = new jsPDF("landscape", "mm", "a4");
    const utsGreen = [85, 107, 47];
    const utsBlue = [224, 231, 255];

    /* -------------------------------------------------
       HELPERS
    --------------------------------------------------*/
    const getTypeFromActivity = (name = "") => {
      if (!name) return "ACTIVIDAD";
      const t = name.toUpperCase();

      if (t.includes("DOCENCIA")) return "DOCENCIA";
      if (t.includes("OACA")) return "OACA";
      if (t.includes("ODA")) return "ODA";
      if (t.includes("COMIT")) return "COMITÉ";
      if (t.includes("MIS")) return "MISIÓN";

      return t.split(" ")[0];
    };

    const getMisionalTeachers = (dayId, moment) => {
      if (!isFiltered || fullSchedules.length === 0) return [];
      const result = [];

      teachers.forEach((t, idx) => {
        const before = !!fullSchedules[idx]?.grid?.[dayId]?.[moment];
        const now = !!schedules[idx]?.grid?.[dayId]?.[moment];
        if (before && !now) result.push(t.fullName);
      });

      return result;
    };

    /* -------------------------------------------------
       ENCABEZADO
    --------------------------------------------------*/
    doc.setFontSize(18);
    doc.setTextColor(...utsGreen);
    doc.text("Comparación de Horarios - UTS", 15, 15);

    doc.setFontSize(11);
    doc.setTextColor(60, 60, 60);
    const listTeachers = teachers.map(t => t.fullName).join(", ");
    const teacherLines = doc.splitTextToSize(`Profesores: ${listTeachers}`, 270);
    doc.text(teacherLines, 15, 25);

    doc.setFontSize(10);
    doc.setTextColor(90, 90, 90);
    const finalY = 25 + (teacherLines.length * 5);
    doc.text(`Generado: ${new Date().toLocaleDateString("es-CO")}`, 15, finalY + 5);

    /* -------------------------------------------------
       TABLA BASE
    --------------------------------------------------*/
    const headers = ["Hora", ...DAYS_OF_WEEK.map(d => d.label)];
    const rows = [];
    const activityMap = {};

    TIME_SLOTS.forEach((slot, rIndex) => {
      const row = [`${slot.start}\n${slot.end}`];

      DAYS_OF_WEEK.forEach((day, cIndex) => {
        const list = [];
        const mis = getMisionalTeachers(day.id, slot.moment);

        schedules.forEach((sched, tIndex) => {
          const act = sched?.grid?.[day.id]?.[slot.moment];

          if (act) {
            list.push({
              teacher: teachers[tIndex].fullName,
              activityName: act.activityName || act.name || act.activity || "Actividad",
              category: act.category || act.categoryName || act.proceso || "",
              type: getTypeFromActivity(act.activityName || act.name || act.activity),
              color: act.color,
              isMisional: false,
            });
          }
        });

        mis.forEach(fullName => {
          list.push({
            teacher: fullName,
            activityName: "Misión Institucional",
            category: "Misión",
            type: "MISIÓN",
            color: null,
            isMisional: true
          });
        });

        if (list.length > 0) {
          row.push("");
          activityMap[`${rIndex}-${cIndex + 1}`] = list;
        } else {
          row.push("—");
        }
      });

      rows.push(row);
    });

    /* -------------------------------------------------
       AUTOTABLE CON SALTO DE PÁGINA CORRECTO
    --------------------------------------------------*/
    autoTable(doc, {
      startY: finalY + 15,
      head: [headers],
      body: rows,
      theme: "grid",

      styles: {
        fontSize: 7,
        cellPadding: 2,
        overflow: "visible",
        halign: "center",
        valign: "top",
        lineColor: [200, 200, 200],
        lineWidth: 0.2,
      },

      headStyles: {
        fillColor: utsGreen,
        textColor: [255, 255, 255],
        fontStyle: "bold",
        fontSize: 9,
      },

      columnStyles: {
        0: { cellWidth: 22, fontStyle: "bold", valign: "middle" }
      },

      didParseCell: (data) => {
        if (data.section !== "body" || data.column.index === 0) return;
        
        const key = `${data.row.index}-${data.column.index}`;
        const acts = activityMap[key];

        if (acts && acts.length > 0) {
          const blockHeight = 11;
          const gap = 1;
          const padding = 3;
          
          const totalHeight = (acts.length * blockHeight) + ((acts.length - 1) * gap) + padding;
          data.cell.styles.minCellHeight = Math.min(totalHeight, 140);
        }
      },

      didDrawCell: (data) => {
        if (data.section !== "body" || data.column.index === 0) return;

        const key = `${data.row.index}-${data.column.index}`;
        const acts = activityMap[key];
        if (!acts || acts.length === 0) return;

        try {
          const { x, y, width, height } = data.cell;
          const blockH = 11;
          const gap = 1;
          let offsetY = y + 1.5;

          acts.forEach((item) => {
            if (offsetY + blockH > y + height) return;

            const bg = item.isMisional ? utsBlue : hexToRgb(item.color);
            const txt = getContrastTextColor(bg);

            doc.setFillColor(...bg);
            doc.rect(x + 1, offsetY, width - 2, blockH, "F");

            doc.setTextColor(...txt);
            const centerX = x + width / 2;
            
            doc.setFontSize(6);
            doc.setFont("helvetica", "bold");
            doc.text(item.teacher, centerX, offsetY + 3, { 
              align: "center",
              maxWidth: width - 3
            });
            
            if (item.activityName) {
              doc.setFontSize(5);
              doc.setFont("helvetica", "normal");
              const actText = doc.splitTextToSize(item.activityName, width - 3);
              doc.text(actText[0] || item.activityName, centerX, offsetY + 6.5, { 
                align: "center"
              });
            }
            
            if (item.category) {
              doc.setFontSize(4.5);
              doc.setFont("helvetica", "italic");
              doc.text(item.category, centerX, offsetY + 9.5, { 
                align: "center",
                maxWidth: width - 3
              });
            }

            offsetY += blockH + gap;
          });

          doc.setDrawColor(200, 200, 200);
          doc.setLineWidth(0.2);
          doc.rect(x, y, width, height, "S");
          
        } catch (cellError) {
          console.warn('Error dibujando celda de comparación:', cellError);
        }
      },

      rowPageBreak: "avoid",
      pageBreak: "auto",
      showHead: "everyPage",
      margin: { top: 40, left: 8, right: 8, bottom: 15 },
      
      didDrawPage: (data) => {
        doc.setFontSize(10);
        doc.setTextColor(...utsGreen);
        doc.text("Comparación de Horarios - UTS", data.settings.margin.left, 10);
      }
    });

    /* -------------------------------------------------
       FOOTER
    --------------------------------------------------*/
    const pages = doc.internal.getNumberOfPages();
    for (let p = 1; p <= pages; p++) {
      doc.setPage(p);
      doc.setFontSize(8);
      doc.setTextColor(120, 120, 120);
      doc.text(
        `Página ${p} de ${pages}`,
        doc.internal.pageSize.width / 2,
        doc.internal.pageSize.height - 10,
        { align: "center" }
      );
    }

    /* -------------------------------------------------
       GUARDAR CON BLOB (SOLUCIÓN AL PROBLEMA)
    --------------------------------------------------*/
    const teacherNamesSafe = teachers
      .map(t => t.fullName.replace(/[^a-zA-Z0-9]/g, '_'))
      .join('_');

    const fileName = `comparacion_${teacherNamesSafe}.pdf`;
    
    // Generar el PDF como blob primero
    const pdfBlob = doc.output('blob');
    
    // Crear URL temporal y descargar
    const url = URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    
    // Limpiar después de un breve delay
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 100);
    
  } catch (error) {
    console.error('Error al generar PDF de comparación:', error);
    alert(`Error al generar el PDF de comparación: ${error.message || 'Error desconocido'}`);
  }
};