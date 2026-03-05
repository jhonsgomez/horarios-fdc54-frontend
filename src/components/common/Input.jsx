// src/components/common/Input.jsx

const Input = ({
  type = "text",
  value,
  onChange,
  placeholder = "",
  label = "",
  error = "",
  disabled = false,
  required = false,
  className = "",
  icon = null,
  ...props
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}

        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={`
              w-full px-4 py-2 border rounded-lg
              focus:ring-2 focus:ring-green-500 focus:border-transparent
              outline-none transition-all
              disabled:bg-gray-100 disabled:cursor-not-allowed
              ${icon ? "pl-10" : ""}
              ${error ? "border-red-300 focus:ring-red-500" : "border-gray-300"}
            `}
          {...props}
        />
      </div>

      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default Input;
