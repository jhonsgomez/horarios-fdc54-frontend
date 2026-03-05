// src/pages/SearchSchedulePage.jsx
import { useState } from 'react';
import { TeacherList, ScheduleGrid, ClassificationFilter } from '../components/schedule';
import { Card, Button, Modal, Loading, ErrorMessage } from '../components/common';
import scheduleApi from '../api/scheduleApi';
import { generateSchedulePDF } from '../utils/pdfGenerator';

const SearchSchedulePage = () => {
  const [scheduleData, setScheduleData] = useState(null);
  const [selectedTeacherId, setSelectedTeacherId] = useState(null);
  const [classification, setClassification] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [generatingPDF, setGeneratingPDF] = useState(false);

  const handleSelectTeacher = async (teacherId) => {
    try {
      setLoading(true);
      setError(null);
      setSelectedTeacherId(teacherId);
      setClassification(null); // Reset filter
      const response = await scheduleApi.getTeacherScheduleGrid(teacherId, null, null);
      setScheduleData(response.data);
      setShowModal(true);
    } catch (err) {
      console.error('Error cargando horario:', err);
      setError(err.message || 'Error cargando el horario del profesor');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = async (newClassification) => {
    if (!selectedTeacherId) return;

    try {
      setLoading(true);
      setError(null);
      setClassification(newClassification);
      const response = await scheduleApi.getTeacherScheduleGrid(
        selectedTeacherId, 
        null, 
        newClassification
      );
      setScheduleData(response.data);
    } catch (err) {
      console.error('Error aplicando filtro:', err);
      setError('Error al filtrar el horario');
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setScheduleData(null);
    setError(null);
    setSelectedTeacherId(null);
    setClassification(null);
  };

  const handleGeneratePDF = () => {
    if (!scheduleData) return;
    
    try {
      setGeneratingPDF(true);
      generateSchedulePDF(scheduleData, scheduleData.teacher?.fullName);
    } catch (err) {
      console.error('Error generando PDF:', err);
      alert('Error al generar el PDF');
    } finally {
      setGeneratingPDF(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card header={<h2 className="text-2xl font-bold" style={{ color: '#556b2f' }}>Buscar Horario de Docente</h2>}>
        <p className="text-gray-600 mb-4">
          Busca y visualiza el horario de cualquier docente
        </p>
      </Card>

      {error && <ErrorMessage message={error} />}

      <TeacherList onSelectTeacher={handleSelectTeacher} />

      <Modal
        isOpen={showModal}
        onClose={handleCloseModal}
        title={`Horario - ${scheduleData?.teacher?.fullName || ''}`}
        size="full"
        footer={
          <div className="flex gap-2">
            <Button 
              variant="outline"
              onClick={handleGeneratePDF}
              disabled={generatingPDF || !scheduleData}
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              }
            >
              {generatingPDF ? 'Generando...' : 'Descargar PDF'}
            </Button>
            <Button variant="secondary" onClick={handleCloseModal}>
              Cerrar
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          {/* Filtro de clasificación */}
          <ClassificationFilter
            currentFilter={classification}
            onFilterChange={handleFilterChange}
            disabled={loading}
          />

          {loading ? (
            <Loading text="Cargando horario..." />
          ) : scheduleData ? (
            <ScheduleGrid 
              schedule={scheduleData} 
              teacherName={scheduleData.teacher?.fullName}
              showColors={true}
            />
          ) : null}
        </div>
      </Modal>
    </div>
  );
};

export default SearchSchedulePage;