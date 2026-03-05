// src/api/axiosConfig.js
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor de peticiones
apiClient.interceptors.request.use(
  (config) => {
    // Agregar timestamp para evitar caché (solo en desarrollo)
    if (import.meta.env.DEV) {
      config.params = {
        ...config.params,
        _t: Date.now()
      };
    }
    
    console.log(`📤 ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Error en la petición:', error);
    return Promise.reject(error);
  }
);

// Interceptor de respuestas
apiClient.interceptors.response.use(
  (response) => {
    console.log(`✅ ${response.config.method.toUpperCase()} ${response.config.url} - ${response.status}`);
    return response;
  },
  (error) => {
    if (error.response) {
      console.error(`❌ Error ${error.response.status}:`, error.response.data);
      
      switch (error.response.status) {
        case 400:
          error.message = 'Datos inválidos. Verifica la información enviada.';
          break;
        case 404:
          error.message = 'Recurso no encontrado.';
          break;
        case 500:
          error.message = 'Error en el servidor. Intenta más tarde.';
          break;
        default:
          error.message = error.response.data?.error || 'Error en la petición.';
      }
    } else if (error.request) {
      console.error('❌ No se recibió respuesta del servidor:', error.request);
      error.message = 'No se pudo conectar con el servidor. Verifica tu conexión.';
    } else {
      console.error('❌ Error al configurar la petición:', error.message);
    }

    return Promise.reject(error);
  }
);

export default apiClient;