// src/components/common/Button.jsx

const Button = ({
  children,
  onClick,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  fullWidth = false,
  className = "",
  icon = null,
}) => {
  const baseStyles =
    "font-medium rounded-lg transition-all duration-200 inline-flex items-center justify-center gap-2";

  // Colores de la paleta
  const variants = {
    primary: {
      style: {
        backgroundColor: disabled ? "#8fa31e" : "#556b2f",
        color: "#ffffff",
      },
      hover: !disabled && "hover:opacity-90",
      className: "shadow-md hover:shadow-lg"
    },
    secondary: {
      style: {
        backgroundColor: disabled ? "#e5e7eb" : "#f3f4f6",
        color: disabled ? "#9ca3af" : "#374151",
      },
      hover: !disabled && "hover:bg-gray-300",
      className: ""
    },
    outline: {
      style: {
        backgroundColor: "transparent",
        color: disabled ? "#8fa31e" : "#556b2f",
        borderWidth: "2px",
        borderColor: disabled ? "#8fa31e" : "#556b2f",
      },
      hover: !disabled && "hover:bg-opacity-10",
      className: disabled ? "" : "hover:bg-[#f7fce8]"
    },
    danger: {
      style: {
        backgroundColor: disabled ? "#fca5a5" : "#dc2626",
        color: "#ffffff",
      },
      hover: !disabled && "hover:opacity-90",
      className: "shadow-md"
    },
    ghost: {
      style: {
        backgroundColor: "transparent",
        color: disabled ? "#9ca3af" : "#374151",
      },
      hover: !disabled && "hover:bg-gray-100",
      className: ""
    },
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  const widthClass = fullWidth ? "w-full" : "";
  const variantConfig = variants[variant];

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={variantConfig.style}
      className={`
        ${baseStyles}
        ${sizes[size]}
        ${widthClass}
        ${variantConfig.hover || ""}
        ${variantConfig.className}
        ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}
        ${className}
      `}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </button>
  );
};

export default Button;