// src/components/schedule/ScheduleGrid.jsx
import { DAYS_OF_WEEK, TIME_SLOTS } from '../../utils/constants';
import { useMemo } from 'react';

const ScheduleGrid = ({ schedule, teacherName }) => {
  const grid = useMemo(() => {
    return schedule?.grid || {};
  }, [schedule?.grid]);

  return (
    <div className="space-y-4">
      {/* Título */}
      {teacherName && (
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">
            Horario de {teacherName}
          </h3>
          <span className="text-sm text-gray-500">
            {schedule?.totalSlots || 0} clases programadas
          </span>
        </div>
      )}

      {/* Grid del horario */}
      <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
        <table className="min-w-full divide-y divide-gray-200">
          <thead style={{ backgroundColor: '#556b2f' }}>
            <tr>
              <th 
                className="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider sticky left-0"
                style={{ backgroundColor: '#556b2f' }}
              >
                Hora
              </th>
              {DAYS_OF_WEEK.map(day => (
                <th
                  key={day.id}
                  className="px-4 py-3 text-center text-xs font-medium text-white uppercase tracking-wider"
                >
                  <div>{day.label}</div>
                  <div className="text-[10px] font-normal opacity-80">{day.short}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {TIME_SLOTS.map(timeSlot => (
              <tr key={timeSlot.moment} className="hover:bg-gray-50">
                <td 
                  className="px-4 py-3 whitespace-nowrap text-xs font-medium text-gray-900 sticky left-0 bg-gray-50"
                  style={{ minWidth: '120px' }}
                >
                  <div>{timeSlot.start}</div>
                  <div className="text-[10px] text-gray-500">{timeSlot.end}</div>
                </td>
                {DAYS_OF_WEEK.map(day => {
                  const activity = grid[day.id]?.[timeSlot.moment];
                  
                  // Log cuando hay actividad
                  if (activity && timeSlot.moment === 0) {
                    console.log(`🎯 Renderizando ${day.id} moment ${timeSlot.moment}:`, {
                      activityName: activity.activityName,
                      convention: activity.convention,
                      color: activity.color,
                      backgroundColor: activity.color || '#f7fce8'
                    });
                  }
                  
                  return (
                    <td
                      key={`${day.id}-${timeSlot.moment}`}
                      className="px-2 py-2 text-xs"
                      style={{ minWidth: '150px' }}
                    >
                      {activity ? (
                        <div 
                          className="rounded-lg p-2 border-l-4 h-full"
                          style={{
                            backgroundColor: activity.color || '#f7fce8',
                            borderColor: '#556b2f'
                          }}
                        >
                          <div className="font-semibold text-gray-900 line-clamp-2 mb-1">
                            {activity.activityName}
                          </div>
                          {activity.group && (
                            <div className="text-[10px] text-gray-600">
                              Grupo: {activity.group}
                            </div>
                          )}
                          {activity.convention && (
                            <div className="text-[10px] text-gray-500 mt-1 line-clamp-1">
                              {activity.convention}
                            </div>
                          )}
                          {activity.classification && (
                            <div className="text-[10px] text-gray-600 mt-1 font-medium">
                              {activity.classification}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="h-full flex items-center justify-center text-gray-300">
                          —
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Leyenda */}
      <div className="flex items-center gap-4 text-xs text-gray-600 px-2">

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-white border border-gray-200 flex items-center justify-center text-gray-300">
            —
          </div>
          <span>Sin actividad</span>
        </div>
      </div>
    </div>
  );
};

export default ScheduleGrid;