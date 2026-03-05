// src/components/schedule/TeacherCard.jsx
import { Card, Button } from '../common';

const TeacherCard = ({ teacher, onViewSchedule }) => {
  return (
    <Card 
      hoverable
      className="transition-all duration-200"
    >
      <div className="flex items-start justify-between gap-4">
        {/* Avatar e Info */}
        <div className="flex items-start gap-4 flex-1">
          <div 
            className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0"
            style={{ backgroundColor: '#556b2f' }}
          >
            {teacher.firstName?.charAt(0)}{teacher.lastName?.charAt(0)}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg text-gray-900 truncate">
              {teacher.fullName}
            </h3>
            
            <div className="mt-2 space-y-1 text-sm text-gray-600">
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 flex-shrink-0" style={{ color: '#556b2f' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                </svg>
                <span className="truncate">{teacher.document}</span>
              </p>
              
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 flex-shrink-0" style={{ color: '#556b2f' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="truncate">{teacher.email}</span>
              </p>
              
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 flex-shrink-0" style={{ color: '#556b2f' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="truncate">{teacher.campus}</span>
              </p>
              
              {teacher.program && (
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4 flex-shrink-0" style={{ color: '#556b2f' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <span className="truncate text-xs">{teacher.program}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Botón */}
        <div className="flex-shrink-0">
          <Button 
            size="sm"
            onClick={() => onViewSchedule(teacher.id)}
          >
            Ver Horario
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default TeacherCard;