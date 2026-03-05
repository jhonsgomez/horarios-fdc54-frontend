// src/hooks/useSearch.js

// Importa el hook useState de React, que permite manejar estados locales dentro de un componente o hook
import { useState } from 'react';

// Importa un módulo personalizado que contiene las funciones para comunicarse con la API de horarios/profesores
import scheduleApi from '../api/scheduleApi';

// Define y exporta el hook personalizado useSearch
export const useSearch = () => {
  // Estado que guarda los resultados de la búsqueda
  const [results, setResults] = useState([]);

  // Estado que indica si la búsqueda está en proceso (cargando)
  const [loading, setLoading] = useState(false);

  // Estado que guarda un mensaje de error si la búsqueda falla
  const [error, setError] = useState(null);

  //  Función asíncrona que realiza la búsqueda de profesores según un término dado
  const searchTeachers = async (searchTerm) => {
    // Si no hay término o si es demasiado corto (menos de 2 caracteres), se limpia la búsqueda
    if (!searchTerm || searchTerm.length < 2) {
      setResults([]); // Vacía los resultados
      return []; // Retorna un arreglo vacío
    }

    try {
      // Activa el estado de carga y limpia errores anteriores
      setLoading(true);
      setError(null);

      // Llama al endpoint de búsqueda de profesores en la API
      const response = await scheduleApi.searchTeachers(searchTerm);

      // Actualiza los resultados con la respuesta del servidor
      setResults(response.data.results);

      // Devuelve los resultados por si otra parte del código los necesita
      return response.data.results;

    } catch (err) {
      // Si ocurre un error en la llamada a la API, guarda el mensaje de error
      setError(err.message || 'Error en la búsqueda');

      // Limpia los resultados en caso de error
      setResults([]);

      // Retorna un arreglo vacío
      return [];

    } finally {
      //  Este bloque se ejecuta SIEMPRE, haya o no error
      // Asegura que el estado de carga vuelva a false después de finalizar la búsqueda
      setLoading(false);
    }
  };

  //  Función para limpiar manualmente los resultados y errores de la búsqueda
  const clearResults = () => {
    setResults([]); // Limpia la lista de resultados
    setError(null); // Borra cualquier mensaje de error anterior
  };

  // Retorna los valores y funciones que podrán usar los componentes
  return {
    results,        // Lista de resultados de búsqueda
    loading,        // Estado de carga (true/false)
    error,          // Mensaje de error (si lo hay)
    searchTeachers, // Función para ejecutar la búsqueda
    clearResults,   // Función para limpiar los resultados
  };
};