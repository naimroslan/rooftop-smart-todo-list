import { useEffect } from "react";
import type { ToastProps } from "~/types/toast.type";

const Toast = ({ message, onClose, durationMs = 4000 }: ToastProps) => {
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(onClose, durationMs);
    return () => window.clearTimeout(timer);
  }, [message, onClose, durationMs]);

  if (!message) return null;

  return (
    <div className="fixed inset-0 pointer-events-none flex flex-col items-end gap-2 px-4 py-6 sm:p-6">
      <div className="pointer-events-auto w-full max-w-sm overflow-hidden rounded-2xl border border-rose-200 bg-rose-50 shadow-lg shadow-rose-100/60">
        <div className="p-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 text-rose-500" aria-hidden>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12" y2="16" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-rose-800">Error</p>
              <p className="text-sm text-rose-700 mt-1">{message}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="ml-2 rounded-md text-rose-500 hover:bg-rose-100 hover:text-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-300"
              aria-label="Dismiss error message"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Toast;
