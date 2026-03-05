// src/components/schedule/TimeSlotSelector.jsx
import { useState } from 'react';
import { DAYS_OF_WEEK, TIME_SLOTS } from '../../utils/constants';
import { Button } from '../common';

const TimeSlotSelector = ({ onSearch }) => {
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedMoment, setSelectedMoment] = useState('');

  const handleSearch = () => {
    if (selectedDay && selectedMoment !== '') {
      onSearch(selectedDay, parseInt(selectedMoment));
    }
  };

  const isValid = selectedDay && selectedMoment !== '';

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Selector de día */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Día de la semana *
          </label>
          <select
            value={selectedDay}
            onChange={(e) => setSelectedDay(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none transition-all"
            style={{ 
              focusRingColor: '#556b2f'
            }}
          >
            <option value="">Selecciona un día</option>
            {DAYS_OF_WEEK.map(day => (
              <option key={day.id} value={day.id}>
                {day.label}
              </option>
            ))}
          </select>
        </div>

        {/* Selector de franja horaria */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Franja horaria *
          </label>
          <select
            value={selectedMoment}
            onChange={(e) => setSelectedMoment(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none transition-all"
            style={{ 
              focusRingColor: '#556b2f'
            }}
          >
            <option value="">Selecciona una franja</option>
            {TIME_SLOTS.map(slot => (
              <option key={slot.moment} value={slot.moment}>
                {slot.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Botón de búsqueda */}
      <div className="flex justify-end">
        <Button
          onClick={handleSearch}
          disabled={!isValid}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Buscar profesores
        </Button>
      </div>

      {/* Vista previa */}
      {isValid && (
        <div 
          className="p-4 rounded-lg border"
          style={{ 
            backgroundColor: '#f7fce8',
            borderColor: '#e3f5ab'
          }}
        >
          <p className="text-sm text-gray-700">
            <span className="font-medium">Buscando:</span> {' '}
            {DAYS_OF_WEEK.find(d => d.id === selectedDay)?.label} - {' '}
            {TIME_SLOTS.find(t => t.moment === parseInt(selectedMoment))?.label}
          </p>
        </div>
      )}
    </div>
  );
};

export default TimeSlotSelector;