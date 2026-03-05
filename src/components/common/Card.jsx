// src/components/common/Card.jsx

const Card = ({ 
  children, 
  className = '',
  hoverable = false,
  onClick = null,
  header = null,
  footer = null
}) => {
  const hoverStyles = hoverable 
    ? 'hover:shadow-xl hover:-translate-y-1 cursor-pointer transition-all duration-200' 
    : '';

  return (
    <div 
      onClick={onClick}
      className={`
        bg-white rounded-xl shadow-md overflow-hidden border border-gray-100
        ${hoverStyles}
        ${className}
      `}
    >
      {header && (
        <div className="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-uts-50 to-white">
          {header}
        </div>
      )}
      
      <div className="p-6">
        {children}
      </div>

      {footer && (
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;