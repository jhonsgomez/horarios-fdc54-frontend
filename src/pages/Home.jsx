// src/pages/Home.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card } from '../components/common';
import scheduleApi from '../api/scheduleApi';

const Home = () => {
  const navigate = useNavigate();
  const [totalTeachers, setTotalTeachers] = useState(0);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await scheduleApi.getAllTeachers();
        setTotalTeachers(response.data.total);
      } catch (error) {
        console.error('Error cargando estadísticas:', error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="space-y-6">
      <Card 
        header={
          
          // Contenedor principal del encabezado
          <div className="flex justify-between items-center">
            {/*  Título principal */}
            <h2 className="text-2xl font-bold" style={{ color: '#556b2f' }}>
              Bienvenido al Sistema de Horarios
            </h2>

            {/* Bloque de docentes registrados centrado */}
            <div className="flex flex-col items-center justify-center text-center">
              <div 
                className="text-3xl font-bold leading-none"
                style={{ color: '#556b2f' }}
              >
                {totalTeachers}
              </div>
              <p className="text-sm text-gray-600">Docentes registrados</p>
            </div>
          </div>
        }
      >
        <p className="text-gray-600 mb-6">
          Organiza y compara tus horarios de manera fácil y confiable
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => navigate('/buscar')}
            className="p-6 rounded-xl border-2 transition-all hover:shadow-lg group"
            style={{ 
              borderColor: '#e3f5ab',
              backgroundColor: '#f7fce8'
            }}
          >
            <div className="flex flex-col items-center text-center gap-3">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"
                style={{ backgroundColor: '#556b2f' }}
              >
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1" style={{ color: '#556b2f' }}>
                  Buscar Horario
                </h3>
                <p className="text-sm text-gray-600">
                  Consulta el horario de cualquier docente de forma rápida y sencilla
                </p>
              </div>
            </div>
          </button>

          <button
            onClick={() => navigate('/comparar')}
            className="p-6 rounded-xl border-2 transition-all hover:shadow-lg group"
            style={{ 
              borderColor: '#e3f5ab',
              backgroundColor: '#f7fce8'
            }}
          >
            <div className="flex flex-col items-center text-center gap-3">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"
                style={{ backgroundColor: '#556b2f' }}
              >
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1" style={{ color: '#556b2f' }}>
                  Comparar Horarios
                </h3>
                <p className="text-sm text-gray-600">
                  Encuentra franjas horarias comunes entre varios docentes
                </p>
              </div>
            </div>
          </button>
        </div>
      </Card>
    </div>
  );
};

export default Home;