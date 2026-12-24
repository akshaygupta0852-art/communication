
import {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import Toast from "./../components/Toast.jsx";

const ToastContext = createContext(null);

export const useToast = () => {
  return useContext(ToastContext);
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((type, message, duration = 3000) => {
    const id = crypto.randomUUID();

    setToasts((prev) => [
      ...prev,
      { id, type, message, duration },
    ]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div className="fixed top-5 right-5 z-[9999] flex flex-col gap-3">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            toast={toast}
            onRemove={removeToast}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}
