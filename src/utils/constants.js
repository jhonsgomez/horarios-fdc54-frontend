// src/utils/constants.js

/**
 * Días de la semana
 */
export const DAYS_OF_WEEK = [
  { id: "lunes", label: "Lunes", short: "L" },
  { id: "martes", label: "Martes", short: "M" },
  { id: "miércoles", label: "Miércoles", short: "X" },
  { id: "jueves", label: "Jueves", short: "J" },
  { id: "viernes", label: "Viernes", short: "V" },
  { id: "sábado", label: "Sábado", short: "S" },
];

/**
 * Franjas horarias (moment 0-20)
 * Cada franja dura 45 minutos
 */
export const TIME_SLOTS = [
  { moment: 0, start: "06:00", end: "06:45", label: "6:00 AM - 6:45 AM" },
  { moment: 1, start: "06:45", end: "07:30", label: "6:45 AM - 7:30 AM" },
  { moment: 2, start: "07:30", end: "08:15", label: "7:30 AM - 8:15 AM" },
  { moment: 3, start: "08:15", end: "09:00", label: "8:15 AM - 9:00 AM" },
  { moment: 4, start: "09:00", end: "09:45", label: "9:00 AM - 9:45 AM" },
  { moment: 5, start: "09:45", end: "10:30", label: "9:45 AM - 10:30 AM" },
  { moment: 6, start: "10:30", end: "11:15", label: "10:30 AM - 11:15 AM" },
  { moment: 7, start: "11:15", end: "12:00", label: "11:15 AM - 12:00 PM" },
  { moment: 8, start: "12:00", end: "12:45", label: "12:00 PM - 12:45 PM" },
  { moment: 9, start: "12:45", end: "13:30", label: "12:45 PM - 1:30 PM" },
  { moment: 10, start: "13:30", end: "14:15", label: "1:30 PM - 2:15 PM" },
  { moment: 11, start: "14:15", end: "15:00", label: "2:15 PM - 3:00 PM" },
  { moment: 12, start: "15:00", end: "15:45", label: "3:00 PM - 3:45 PM" },
  { moment: 13, start: "15:45", end: "16:30", label: "3:45 PM - 4:30 PM" },
  { moment: 14, start: "16:30", end: "17:15", label: "4:30 PM - 5:15 PM" },
  { moment: 15, start: "17:15", end: "18:00", label: "5:15 PM - 6:00 PM" },
  { moment: 16, start: "18:00", end: "18:45", label: "6:00 PM - 6:45 PM" },
  { moment: 17, start: "18:45", end: "19:30", label: "6:45 PM - 7:30 PM" },
  { moment: 18, start: "19:30", end: "20:15", label: "7:30 PM - 8:15 PM" },
  { moment: 19, start: "20:15", end: "21:00", label: "8:15 PM - 9:00 PM" },
  { moment: 20, start: "21:00", end: "21:45", label: "9:00 PM - 9:45 PM" },
];

/**
 * Obtiene la info de una franja horaria por su moment
 * @param {number} moment - Número del moment (0-20)
 * @returns {Object|null} Info de la franja horaria
 */
export const getTimeSlotByMoment = (moment) => {
  return TIME_SLOTS.find((slot) => slot.moment === parseInt(moment)) || null;
};

/**
 * Obtiene el label de una franja horaria
 * @param {number} moment - Número del moment (0-20)
 * @returns {string} Label formateado
 */
export const getTimeSlotLabel = (moment) => {
  const slot = getTimeSlotByMoment(moment);
  return slot ? slot.label : "N/A";
};

/**
 * Obtiene el rango de tiempo corto (ej: "06:00-06:45")
 * @param {number} moment - Número del moment (0-20)
 * @returns {string} Rango de tiempo
 */
export const getTimeRange = (moment) => {
  const slot = getTimeSlotByMoment(moment);
  return slot ? `${slot.start}-${slot.end}` : "N/A";
};

/**
 * Campus disponibles
 */
export const CAMPUS = [
  { id: "bucaramanga", label: "Bucaramanga" },
  { id: "barrancabermeja", label: "Barrancabermeja" },
  { id: "piedecuesta", label: "Piedecuesta" },
];

/**
 * Colores para las actividades (para la rejilla visual)
 */
export const ACTIVITY_COLORS = [
  "bg-blue-100 border-blue-300 text-blue-800",
  "bg-green-100 border-green-300 text-green-800",
  "bg-purple-100 border-purple-300 text-purple-800",
  "bg-yellow-100 border-yellow-300 text-yellow-800",
  "bg-pink-100 border-pink-300 text-pink-800",
  "bg-indigo-100 border-indigo-300 text-indigo-800",
  "bg-red-100 border-red-300 text-red-800",
  "bg-teal-100 border-teal-300 text-teal-800",
];

/**
 * Obtiene un color aleatorio para una actividad
 * @param {number} index - Índice de la actividad
 * @returns {string} Clase de color de Tailwind
 */
export const getActivityColor = (index) => {
  return ACTIVITY_COLORS[index % ACTIVITY_COLORS.length];
};

/**
 * Endpoints de la API
 */
export const API_ENDPOINTS = {
  TEACHERS: "/schedules/teachers",
  SEARCH_TEACHERS: "/schedules/teachers/search",
  TEACHER_GRID: (id) => `/schedules/teachers/${id}/grid`,
  TEACHER_SCHEDULE: (id) => `/schedules/teacher/${id}`,
  SEARCH_BY_TIMESLOT: "/schedules/search",
  COMPARE_SCHEDULES: "/schedules/compare",
};

/**
 * Mensajes de error comunes
 */
export const ERROR_MESSAGES = {
  NETWORK_ERROR: "Error de conexión. Verifica tu conexión a internet.",
  SERVER_ERROR: "Error en el servidor. Intenta de nuevo más tarde.",
  NOT_FOUND: "No se encontró la información solicitada.",
  VALIDATION_ERROR: "Por favor verifica los datos ingresados.",
  UNKNOWN_ERROR: "Ocurrió un error inesperado.",
};
