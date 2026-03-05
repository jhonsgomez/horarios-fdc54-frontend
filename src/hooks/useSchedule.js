// src/hooks/useSchedule.js

// Importa el hook useState de React para manejar estados dentro del hook personalizado
import { useState } from 'react';

// Importa el módulo scheduleApi, que contiene las funciones para interactuar con la API de horarios
import scheduleApi from '../api/scheduleApi';

// Define y exporta el hook personalizado useSchedule
export const useSchedule = () => {
  // Estado que almacena el horario actual de un profesor (puede ser un objeto o null)
  const [schedule, setSchedule] = useState(null);

  // Estado que indica si hay una solicitud en curso (sirve para mostrar indicadores de carga)
  const [loading, setLoading] = useState(false);

  // Estado para guardar mensajes de error en caso de fallar una petición
  const [error, setError] = useState(null);

  //  Función asíncrona para obtener el horario (grid) de un profesor específico
  const fetchScheduleGrid = async (teacherId, semester = null) => {
    try {
      // Activa el estado de carga y limpia errores previos
      setLoading(true);
      setError(null);

      // Llama al endpoint de la API que devuelve el horario del profesor
      const response = await scheduleApi.getTeacherScheduleGrid(teacherId, semester);

      // Guarda la respuesta (datos del horario) en el estado
      setSchedule(response.data);

      // Devuelve los datos del horario (por si se necesitan en otro lugar)
      return response.data;

    } catch (err) {
      // Captura el error y genera un mensaje más claro
      const errorMsg = err.message || 'Error cargando horario';

      // Guarda el mensaje en el estado de error
      setError(errorMsg);

      // Lanza de nuevo el error para que pueda manejarse fuera del hook si es necesario
      throw new Error(errorMsg);

    } finally {
      //  Este bloque se ejecuta SIEMPRE, sin importar si hubo éxito o error
      // Desactiva el estado de carga, asegurando que loading vuelva a false
      setLoading(false);
    }
  };

  //  Función para comparar los horarios de varios profesores
  const compareSchedules = async (teacherIds, semester = null) => {
    try {
      // Activa el estado de carga y limpia errores previos
      setLoading(true);
      setError(null);

      // Llama al endpoint de la API que compara los horarios de los profesores seleccionados
      const response = await scheduleApi.compareSchedules(teacherIds, semester);

      // Devuelve los datos comparativos directamente (no se guardan en el estado principal)
      return response.data;

    } catch (err) {
      // Captura el error y genera un mensaje adecuado
      const errorMsg = err.message || 'Error comparando horarios';

      // Guarda el error en el estado
      setError(errorMsg);

      // Lanza de nuevo el error para que pueda manejarse externamente
      throw new Error(errorMsg);

    } finally {
      // 🔹 Se ejecuta siempre, independientemente de si la llamada falló o tuvo éxito
      // Asegura que el indicador de carga se apague
      setLoading(false);
    }
  };

  //  Función para limpiar el estado del horario y los errores (por ejemplo, al cambiar de profesor)
  const clearSchedule = () => {
    setSchedule(null); // Borra el horario actual
    setError(null);    // Limpia cualquier mensaje de error
  };

  // Retorna las variables y funciones que podrán usar los componentes que utilicen este hook
  return {
    schedule,          // Horario del profesor actual
    loading,           // Estado de carga (true o false)
    error,             // Mensaje de error (si hay alguno)
    fetchScheduleGrid, // Función para obtener el horario de un profesor
    compareSchedules,  // Función para comparar horarios entre varios profesores
    clearSchedule      // Función para limpiar el horario y errores
  };
};