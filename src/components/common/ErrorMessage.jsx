// src/components/common/ErrorMessage.jsx

const ErrorMessage = ({ message, onRetry = null, variant = "error" }) => {
  const variants = {
    error: {
      bg: "bg-red-50",
      border: "border-red-200",
      text: "text-red-800",
      icon: "❌",
    },
    warning: {
      bg: "bg-yellow-50",
      border: "border-yellow-200",
      text: "text-yellow-800",
      icon: "⚠️",
    },
    info: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      text: "text-blue-800",
      icon: "ℹ️",
    },
  };

  const style = variants[variant];

  return (
    <div
      className={`
        ${style.bg} ${style.border} ${style.text}
        border rounded-lg p-4 flex items-start gap-3
      `}
    >
      <span className="text-xl flex-shrink-0">{style.icon}</span>

      <div className="flex-1">
        <p className="font-medium">{message}</p>

        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-2 text-sm underline hover:no-underline"
          >
            Intentar de nuevo
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;
