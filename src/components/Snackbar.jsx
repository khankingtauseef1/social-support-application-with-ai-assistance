import React from "react";
import { CheckCircle, AlertCircle, X } from "lucide-react";

const Snackbar = ({ open, message, type = "success", onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 animate-fade-in"
      role="alert"
      aria-live="polite"
      aria-atomic="true"
    >
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg ${
          type === "success" ? "bg-green-600" : "bg-red-600"
        } text-white min-w-[300px]`}
      >
        {type === "success" ? (
          <CheckCircle size={20} className="flex-shrink-0" aria-hidden="true" />
        ) : (
          <AlertCircle size={20} className="flex-shrink-0" aria-hidden="true" />
        )}
        <span className="flex-1">{message}</span>
        <button
          onClick={onClose}
          className="ml-2 hover:bg-white/20 rounded p-1 transition-colors"
          aria-label="Close notification"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
};

export default Snackbar;
