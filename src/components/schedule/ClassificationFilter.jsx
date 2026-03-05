// src/components/schedule/ClassificationFilter.jsx
const CLASSIFICATIONS = [
  { id: 'todas', label: 'Todas las actividades', color: '#e5e7eb' },
  { id: 'Docencia directa', label: 'Filtrar Misionales', color: '#c9d130' }
];

const ClassificationFilter = ({ currentFilter, onFilterChange, disabled = false }) => {
  return (
    <div className="flex flex-wrap gap-2 items-center">
      <span className="text-sm font-medium text-gray-700">Filtrar por:</span>
      {CLASSIFICATIONS.map(classification => (
        <button
          key={classification.id}
          onClick={() => onFilterChange(classification.id === 'todas' ? null : classification.id)}
          disabled={disabled}
          className={`
            px-4 py-2 rounded-lg text-sm font-medium transition-all
            ${currentFilter === (classification.id === 'todas' ? null : classification.id)
              ? 'ring-2 ring-offset-2 shadow-md'
              : 'hover:shadow-md'
            }
            ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          `}
          style={{
            backgroundColor: currentFilter === (classification.id === 'todas' ? null : classification.id)
              ? classification.color
              : '#ffffff',
            borderWidth: '2px',
            borderColor: classification.color,
            color: currentFilter === (classification.id === 'todas' ? null : classification.id)
              ? '#ffffff'
              : '#374151',
            ringColor: classification.color
          }}
        >
          {classification.label}
        </button>
      ))}
    </div>
  );
};

export default ClassificationFilter;