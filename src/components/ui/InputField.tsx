interface InputFieldProps {
  label: string;
  placeholder?: string;
  value: string;
  type?: string;
  large?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export default function InputField({
  label,
  placeholder,
  value,
  type = "text",
  large = false,
  onChange,
}: InputFieldProps) {
  const baseClasses = `
    w-full px-4 py-3 
    bg-white/70 dark:bg-gray-900/70 
    backdrop-blur-xl 
    border border-gray-200/50 dark:border-gray-700/50 
    rounded-xl 
    text-gray-900 dark:text-white 
    placeholder-gray-500 dark:placeholder-gray-400
    focus:outline-none focus:ring-2 focus:ring-blue-500/50 dark:focus:ring-purple-500/50
    focus:border-transparent
    transition-all duration-300
    hover:border-gray-300/70 dark:hover:border-gray-600/70
    resize-none
  `;

  const textareaClasses = `
    ${baseClasses}
    min-h-[120px]
    ${large ? "min-h-[200px]" : ""}
  `;

  return (
    <div className="relative group">
      {/* Label */}
      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-200">
        {label}
      </label>

      {/* Input/Textarea Container with Gradient Border Effect */}
      <div className="relative">
        {/* Gradient Border Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-xl blur-sm opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300"></div>
        
        {/* Input/Textarea */}
        <div className="relative">
          {large ? (
            <textarea
              value={value}
              onChange={onChange}
              placeholder={placeholder}
              className={textareaClasses}
              rows={large ? 8 : 5}
            />
          ) : (
            <input
              type={type}
              value={value}
              onChange={onChange}
              placeholder={placeholder}
              className={baseClasses}
            />
          )}
        </div>

        {/* Focus Ring Enhancement */}
        <div className="absolute inset-0 rounded-xl ring-2 ring-transparent group-focus-within:ring-blue-500/30 dark:group-focus-within:ring-purple-500/30 transition-all duration-300 pointer-events-none"></div>
      </div>

      {/* Character Count for Large Textarea */}
      {large && (
        <div className="mt-2 text-right">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {value.length} characters
          </span>
        </div>
      )}
    </div>
  );
}