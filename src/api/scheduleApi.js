// src/api/scheduleApi.js
import apiClient from './axiosConfig';
import { API_ENDPOINTS } from '../utils/constants';

/**
 * API para manejar todas las peticiones relacionadas con horarios
 */
const scheduleApi = {
  /**
   * Obtiene todos los profesores activos
   * @returns {Promise} Lista de profesores
   */
  getAllTeachers: async () => {
    const response = await apiClient.get(API_ENDPOINTS.TEACHERS);
    return response.data;
  },
     
  /**
   * Busca profesores por nombre, apellido o documento
   * @param {string} searchTerm - Término de búsqueda
   */
  searchTeachers: async (searchTerm) => {
    const response = await apiClient.get(API_ENDPOINTS.SEARCH_TEACHERS, {
      params: { q: searchTerm }
    });
    return response.data;
  },
   
  /**
   * Obtiene el horario de un profesor en formato rejilla
   * @param {number} teacherId - ID del profesor
   * @param {string} semester - Semestre (opcional)
   * @param {string} classification - Clasificación para filtrar (opcional)
   * @returns {Promise} Horario en formato rejilla
   */
  getTeacherScheduleGrid: async (teacherId, semester = null, classification = null) => {
    const params = {};
    if (semester) params.semester = semester;
    if (classification) params.classification = classification;
    
    const response = await apiClient.get(
      API_ENDPOINTS.TEACHER_GRID(teacherId),
      { params }
    );
    return response.data;
  },
   
  /**
   * Obtiene el horario completo de un profesor
   * @param {number} teacherId - ID del profesor
   * @param {string} semester - Semestre (opcional)
   * @returns {Promise} Horario del profesor
   */
  getTeacherSchedule: async (teacherId, semester = null) => {
    const params = semester ? { semester } : {};
    const response = await apiClient.get(
      API_ENDPOINTS.TEACHER_SCHEDULE(teacherId),
      { params }
    );
    return response.data;
  },
   
  /**
   * Busca qué profesores están ocupados en una franja horaria
   * @param {string} day - Día de la semana
   * @param {number} moment - Franja horaria (0-14)
   * @param {string} semester - Semestre (opcional)
   * @returns {Promise} Profesores ocupados y disponibles
   */
  searchByTimeSlot: async (day, moment, semester = null) => {
    const params = { day, moment };
    if (semester) params.semester = semester;
        
    const response = await apiClient.get(
      API_ENDPOINTS.SEARCH_BY_TIMESLOT,
      { params }
    );
    return response.data;
  },
   
  /**
   * Compara disponibilidad entre varios profesores
   * @param {Array<number>} teacherIds - IDs de los profesores
   * @param {string} semester - Semestre (opcional)
   * @returns {Promise} Franjas comunes disponibles
   */
  compareSchedules: async (teacherIds, semester = null) => {
    const body = { teacherIds };
    if (semester) body.semester = semester;
        
    const response = await apiClient.post(
      API_ENDPOINTS.COMPARE_SCHEDULES,
      body
    );
    return response.data;
  }
};

export default scheduleApi;