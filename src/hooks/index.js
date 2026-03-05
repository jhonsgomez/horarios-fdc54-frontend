// src/hooks/index.js

// Reexporta el hook personalizado useTeachers desde su archivo correspondiente
// Esto permite importar useTeachers directamente desde "src/hooks" en lugar de escribir toda la ruta
export { useTeachers } from './useTeachers';

// Reexporta el hook personalizado useSchedule (maneja horarios y comparaciones)
export { useSchedule } from './useSchedule';

// Reexporta el hook personalizado useSearch (maneja la lógica de búsqueda de profesores)
export { useSearch } from './useSearch';