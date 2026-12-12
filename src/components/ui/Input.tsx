import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export function Input({
  label,
  helperText,
  error,
  id,
  className = '',
  ...props
}: InputProps) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-medium text-[#36423A]"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-[#18201B] placeholder:text-[#869189] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 focus:border-[#1B4332] min-h-[40px] ${
          error ? 'border-[#DC2626]' : 'border-[#D8DDD6]'
        } ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-[#DC2626]">{error}</span>}
      {!error && helperText && (
        <span className="text-xs text-[#616E65]">{helperText}</span>
      )}
    </div>
  );
}
