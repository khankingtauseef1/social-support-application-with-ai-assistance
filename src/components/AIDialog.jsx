import React, { useEffect, useRef } from "react";
import { X, AlertCircle } from "lucide-react";

const AIDialog = ({
  isOpen,
  onClose,
  suggestion,
  setSuggestion,
  loading,
  error,
  onGenerate,
  onAccept,
}) => {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      // Focus the close button when dialog opens
      closeButtonRef.current?.focus();

      // Trap focus within dialog
      const handleKeyDown = (e) => {
        if (e.key === "Escape") {
          onClose();
        }

        // Tab key focus trapping
        if (e.key === "Tab") {
          const focusableElements = dialogRef.current?.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          );

          if (focusableElements && focusableElements.length > 0) {
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (e.shiftKey && document.activeElement === firstElement) {
              e.preventDefault();
              lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
              e.preventDefault();
              firstElement.focus();
            }
          }
        }
      };

      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 animate-fade-in"
        role="document"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 id="ai-dialog-title" className="text-2xl font-bold text-gray-800">
            AI Writing Assistant
          </h2>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded p-1"
            aria-label="Close AI assistant dialog"
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>

        {!suggestion && !loading && !error && (
          <div
            className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4 flex items-start gap-3"
            role="status"
          >
            <AlertCircle
              className="text-blue-600 mt-0.5 flex-shrink-0"
              size={20}
              aria-hidden="true"
            />
            <p className="text-sm text-blue-800">
              Click "Generate" to get AI assistance with writing this section.
            </p>
          </div>
        )}

        {loading && (
          <div
            className="flex justify-center py-8"
            role="status"
            aria-live="polite"
            aria-label="Generating AI suggestion"
          >
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <span className="sr-only">Loading AI suggestion...</span>
          </div>
        )}

        {error && (
          <div
            className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 flex items-start gap-3"
            role="alert"
            aria-live="assertive"
          >
            <AlertCircle
              className="text-red-600 mt-0.5 flex-shrink-0"
              size={20}
              aria-hidden="true"
            />
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {suggestion && (
          <div className="mb-4">
            <label
              htmlFor="ai-suggestion-textarea"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              AI Suggestion (You can edit this)
            </label>
            <textarea
              id="ai-suggestion-textarea"
              value={suggestion}
              onChange={(e) => setSuggestion(e.target.value)}
              rows={6}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              aria-label="Edit AI generated suggestion"
            />
          </div>
        )}

        <div className="flex justify-end gap-3">
          {!suggestion ? (
            <>
              <button
                onClick={onClose}
                className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                Cancel
              </button>
              <button
                onClick={onGenerate}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Generate AI suggestion"
              >
                Generate
              </button>
            </>
          ) : (
            <>
              <button
                onClick={onClose}
                className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                Discard
              </button>
              <button
                onClick={onAccept}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                Accept & Use
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIDialog;
