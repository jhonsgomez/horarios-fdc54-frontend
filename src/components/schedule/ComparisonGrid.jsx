// src/components/schedule/ComparisonGrid.jsx
import { DAYS_OF_WEEK, TIME_SLOTS } from '../../utils/constants';
import { useMemo } from 'react';

const ComparisonGrid = ({ teachers, schedules, fullSchedules = [], isFiltered = false }) => {
  // Crear un mapa de ocupación para cada profesor
  const getOccupiedSlots = (schedule) => {
    const occupied = new Set();
    if (schedule?.grid) {
      Object.keys(schedule.grid).forEach(day => {
        Object.keys(schedule.grid[day]).forEach(moment => {
          const activity = schedule.grid[day][moment];
          if (activity) {
            occupied.add(`${day}-${moment}`);
          }
        });
      });
    }
    return occupied;
  };

  const occupiedByTeacher = useMemo(() => 
    schedules.map(schedule => getOccupiedSlots(schedule)),
    [schedules]
  );

  const fullOccupiedByTeacher = useMemo(() => 
    fullSchedules.map(schedule => getOccupiedSlots(schedule)),
    [fullSchedules]
  );

  // Obtener los profesores que tenían actividad en el horario completo pero no en el filtrado
  const getMisionalTeachers = (day, moment) => {
    if (!isFiltered || fullSchedules.length === 0) return [];
    
    const slotKey = `${day}-${moment}`;
    const misionalTeachers = [];
    
    teachers.forEach((teacher, idx) => {
      const hadActivityInFull = fullOccupiedByTeacher[idx]?.has(slotKey);
      const hasActivityNow = occupiedByTeacher[idx]?.has(slotKey);
      
      // Si tenía actividad en el horario completo pero no ahora = está en misional
      if (hadActivityInFull && !hasActivityNow) {
        misionalTeachers.push(teacher);
      }
    });
    
    return misionalTeachers;
  };

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead style={{ backgroundColor: '#556b2f' }}>
            <tr>
              <th className="px-2 py-3 text-xs font-medium text-white uppercase sticky left-0" style={{ backgroundColor: '#556b2f', minWidth: '100px' }}>
                Hora
              </th>
              {DAYS_OF_WEEK.map(day => (
                <th key={day.id} className="px-2 py-3 text-center text-xs font-medium text-white uppercase" style={{ minWidth: '150px' }}>
                  <div>{day.label}</div>
                  <div className="text-[10px] font-normal opacity-80">{day.short}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {TIME_SLOTS.map(timeSlot => (
              <tr key={timeSlot.moment} className="hover:bg-gray-50">
                <td className="px-2 py-2 text-xs font-medium text-gray-900 sticky left-0 bg-gray-50" style={{ minWidth: '100px' }}>
                  <div>{timeSlot.start}</div>
                  <div className="text-[10px] text-gray-500">{timeSlot.end}</div>
                </td>
                {DAYS_OF_WEEK.map(day => {
                  const misionalTeachers = getMisionalTeachers(day.id, timeSlot.moment);
                  const teacherActivities = schedules.map((schedule, idx) => {
                    const activity = schedule?.grid?.[day.id]?.[timeSlot.moment];
                    return activity ? { teacher: teachers[idx], activity } : null;
                  }).filter(Boolean);

                  const hasAnyContent = teacherActivities.length > 0 || misionalTeachers.length > 0;

                  return (
                    <td key={`${day.id}-${timeSlot.moment}`} className="px-1 py-1" style={{ minWidth: '150px' }}>
                      {hasAnyContent ? (
                        <div className="space-y-1">
                          {/* Mostrar actividades visibles (misionales) */}
                          {teacherActivities.map((item, idx) => (
                            <div
                              key={`activity-${idx}`}
                              className="rounded p-1.5 border-l-2 text-xs"
                              style={{
                                backgroundColor: item.activity.color || '#f7fce8',
                                borderColor: '#556b2f'
                              }}
                            >
                              <div className="font-semibold text-[10px] truncate text-gray-900">
                                {item.teacher.fullName}
                              </div>
                              <div className="text-[9px] text-gray-600 truncate">
                                {item.activity.activityName}
                              </div>
                              {item.activity.convention && (
                                <div className="text-[8px] text-gray-500 truncate mt-0.5">
                                  {item.activity.convention}
                                </div>
                              )}
                            </div>
                          ))}
                          
                          {/* Mostrar profesores en misional (actividades ocultas por filtro) */}
                          {misionalTeachers.map((teacher, idx) => (
                            <div
                              key={`misional-${idx}`}
                              className="rounded p-1.5 border-l-2 text-xs"
                              style={{
                                backgroundColor: '#e0e7ff',
                                borderColor: '#818cf8'
                              }}
                            >
                              <div className="font-semibold text-[10px] text-indigo-900">
                                📋 Misional
                              </div>
                              <div className="text-[9px] text-indigo-700 truncate">
                                {teacher.fullName}
                              </div>
                              {teacher.document && (
                                <div className="text-[8px] text-indigo-600 truncate mt-0.5">
                                  Doc: {teacher.document}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        // Celda vacía
                        <div className="text-gray-300 text-center text-xs">—</div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Leyenda simplificada */}
      <div className="flex flex-wrap gap-4 text-xs text-gray-600">
        {isFiltered && (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded border-l-2" style={{ backgroundColor: '#e0e7ff', borderColor: '#818cf8' }} />
            <span>Misional (docencia directa oculta)</span>
          </div>
        )}
        <div className="flex items-center gap-2">
        </div>
      </div>
    </div>
  );
};

export default ComparisonGrid;