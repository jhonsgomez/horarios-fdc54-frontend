// src/hooks/useTeachers.js

// Importa los hooks useState y useEffect de React
import { useState, useEffect } from 'react';

// Importa un módulo personalizado para hacer llamadas a la API de horarios/profesores
import scheduleApi from '../api/scheduleApi';

// Define y exporta un hook personalizado llamado useTeachers
export const useTeachers = () => {
  // Estado que guarda la lista de profesores
  const [teachers, setTeachers] = useState([]);

  // Estado que indica si los datos están cargando
  const [loading, setLoading] = useState(true);

  // Estado para almacenar posibles errores al cargar los datos
  const [error, setError] = useState(null);

  // Función asíncrona para cargar los profesores desde la API
  const loadTeachers = async () => {
    try {
      // Activa el estado de carga y limpia errores previos
      setLoading(true);
      setError(null);

      // Llama al método getAllTeachers() de la API
      const response = await scheduleApi.getAllTeachers();

      // Actualiza el estado con los profesores obtenidos
      setTeachers(response.data.teachers);

      // Retorna los datos (por si otra función necesita usarlos)
      return response.data.teachers;

    } catch (err) {
      // Si ocurre un error en la llamada a la API, se guarda el mensaje de error
      setError(err.message || 'Error cargando profesores');

      // Retorna un arreglo vacío para mantener coherencia en el tipo de dato
      return [];

    } finally {
      //  Este bloque se ejecuta SIEMPRE, haya error o no
      // Desactiva el estado de carga, asegurando que loading vuelva a false
      // incluso si hubo un error o si la solicitud fue exitosa
      setLoading(false);
    }
  };

  // useEffect ejecuta la carga de profesores cuando el componente se monta por primera vez
  useEffect(() => {
    loadTeachers();
  }, []); // El arreglo vacío [] asegura que solo se ejecute una vez

  // Retorna los valores y funciones que otros componentes podrán usar
  return {
    teachers,  // Lista de profesores
    loading,   // Estado de carga
    error,     // Mensaje de error (si existe)
    refetch: loadTeachers // Función para recargar manualmente los datos
  };
};
