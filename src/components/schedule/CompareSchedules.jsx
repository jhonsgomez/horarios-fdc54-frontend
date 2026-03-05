import { useState } from 'react';
import { Button, Loading, ErrorMessage, Card } from '../common';
import SearchBar from './SearchBar';
import ComparisonGrid from './ComparisonGrid';
import ClassificationFilter from './ClassificationFilter';
import scheduleApi from '../../api/scheduleApi';
// 📄 Importamos el generador de PDF comparado
import { generateComparisonPDF } from '../../utils/pdfGenerator';

const CompareSchedules = () => {
  // 🧠 Estados de la vista
  const [selectedTeachers, setSelectedTeachers] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [fullSchedules, setFullSchedules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [comparing, setComparing] = useState(false);
  const [error, setError] = useState(null);
  const [classificationFilter, setClassificationFilter] = useState(null);

  // 🔍 Buscar profesores
  const handleSearch = async (searchTerm) => {
    if (!searchTerm || searchTerm.length < 2) {
      setSearchResults([]);
      return;
    }

    try {
      setLoading(true);
      const response = await scheduleApi.searchTeachers(searchTerm);
      setSearchResults(response.data.results);
    } catch (err) {
      console.error('Error buscando:', err);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  // ➕ Agregar profesor
  const addTeacher = (teacher) => {
    if (selectedTeachers.find(t => t.id === teacher.id)) return;
    setSelectedTeachers([...selectedTeachers, teacher]);
    setSearchResults([]);
    setSchedules([]);
    setFullSchedules([]);
  };

  // ➖ Quitar profesor
  const removeTeacher = (teacherId) => {
    setSelectedTeachers(selectedTeachers.filter(t => t.id !== teacherId));
    setSchedules([]);
    setFullSchedules([]);
  };

  // 🔄 Comparar horarios
  const handleCompare = async () => {
    if (selectedTeachers.length < 2) {
      setError('Selecciona al menos 2 profesores para comparar');
      return;
    }

    try {
      setComparing(true);
      setError(null);

      // 📋 Cargamos horarios completos y filtrados
      const fullSchedulePromises = selectedTeachers.map(t => scheduleApi.getTeacherScheduleGrid(t.id, null, null));
      const filteredSchedulePromises = selectedTeachers.map(t => scheduleApi.getTeacherScheduleGrid(t.id, null, classificationFilter));

      const [fullResponses, filteredResponses] = await Promise.all([
        Promise.all(fullSchedulePromises),
        Promise.all(filteredSchedulePromises)
      ]);

      setFullSchedules(fullResponses.map(res => res.data));
      setSchedules(filteredResponses.map(res => res.data));
    } catch (err) {
      setError(err.message || 'Error comparando horarios');
    } finally {
      setComparing(false);
    }
  };

  // 🔧 Cambiar filtro
  const handleFilterChange = async (newFilter) => {
    setClassificationFilter(newFilter);
    if (schedules.length > 0) {
      try {
        setComparing(true);
        const schedulePromises = selectedTeachers.map(t => scheduleApi.getTeacherScheduleGrid(t.id, null, newFilter));
        const responses = await Promise.all(schedulePromises);
        setSchedules(responses.map(res => res.data));
      } catch (err) {
        setError(err.message || 'Error actualizando filtros');
      } finally {
        setComparing(false);
      }
    }
  };

  // 🧾 Renderizado principal
  return (
    <div className="space-y-6">
      {/* Selección de profesores */}
      <Card header={<h3 className="font-semibold text-lg">Seleccionar profesores</h3>}>
        <div className="space-y-4">
          <SearchBar onSearch={handleSearch} placeholder="Buscar profesor para agregar..." />
          {loading && <p className="text-sm text-gray-500">Buscando...</p>}

          {/* Resultados */}
          {searchResults.length > 0 && (
            <div className="border border-gray-200 rounded-lg max-h-60 overflow-y-auto">
              {searchResults.map(teacher => (
                <div key={teacher.id} onClick={() => addTeacher(teacher)} className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-0">
                  <p className="font-medium text-sm">{teacher.fullName}</p>
                  <p className="text-xs text-gray-500">{teacher.email}</p>
                </div>
              ))}
            </div>
          )}

          {/* Profesores seleccionados */}
          {selectedTeachers.length > 0 && (
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">
                Profesores seleccionados ({selectedTeachers.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedTeachers.map(teacher => (
                  <div key={teacher.id} className="flex items-center gap-2 px-3 py-2 rounded-lg border" style={{ backgroundColor: '#f7fce8', borderColor: '#e3f5ab' }}>
                    <span className="text-sm font-medium">{teacher.fullName}</span>
                    <button onClick={() => removeTeacher(teacher.id)} className="text-gray-500 hover:text-red-600 transition-colors">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Botón comparar */}
          <div className="flex justify-end">
            <Button onClick={handleCompare} disabled={selectedTeachers.length < 2 || comparing}>
              {comparing ? 'Comparando...' : 'Comparar Horarios'}
            </Button>
          </div>
        </div>
      </Card>

      {/* Mensajes */}
      {error && <ErrorMessage message={error} />}
      {comparing && <Loading text="Cargando horarios..." />}

      {/* Resultados comparados */}
      {schedules.length > 0 && (
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Comparación de Horarios</h3>
              <ClassificationFilter currentFilter={classificationFilter} onFilterChange={handleFilterChange} disabled={comparing} />
            </div>

            {/* 📅 Cuadrícula de comparación */}
            <ComparisonGrid teachers={selectedTeachers} schedules={schedules} fullSchedules={fullSchedules} isFiltered={classificationFilter !== null} />

            {/* 🧾 Botón para generar PDF comparado */}
            <div className="flex justify-end mt-4">
              <Button onClick={() => generateComparisonPDF(selectedTeachers, schedules)} style={{ backgroundColor: '#556b2f', color: 'white' }}>
                Generar PDF Comparado
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default CompareSchedules;