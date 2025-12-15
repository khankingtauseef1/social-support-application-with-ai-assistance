import React from "react";
import { Sparkles } from "lucide-react";

const TextAreaField = ({
  label,
  value,
  onChange,
  error,
  required = false,
  onAiHelp,
  fieldName,
  placeholder,
  id,
}) => {
  const fieldId = id || `textarea-${fieldName}`;
  const errorId = `${fieldId}-error`;
  const buttonId = `${fieldId}-ai-button`;

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-1">
        <label
          htmlFor={fieldId}
          className="block text-sm font-medium text-gray-700"
        >
          {label}{" "}
          {required && (
            <span className="text-red-500" aria-label="required">
              *
            </span>
          )}
        </label>
        <button
          id={buttonId}
          type="button"
          onClick={() => onAiHelp(fieldName)}
          className="flex items-center gap-1 px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors focus:ring-2 focus:ring-purple-500 focus:outline-none"
          aria-label={`Get AI help for ${label}`}
        >
          <Sparkles size={16} aria-hidden="true" />
          Help Me Write
        </button>
      </div>
      <textarea
        id={fieldId}
        value={value}
        onChange={onChange}
        rows={4}
        placeholder={placeholder || `Describe your ${label.toLowerCase()}...`}
        required={required}
        aria-required={required}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? errorId : undefined}
        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {error && (
        <p
          id={errorId}
          className="mt-1 text-sm text-red-600"
          role="alert"
          aria-live="polite"
        >
          {error}
        </p>
      )}
    </div>
  );
};

export default TextAreaField;
