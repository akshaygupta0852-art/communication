
import { useEffect } from "react";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  X,
} from "lucide-react";

const toastStyles = {
  success: {
    icon: CheckCircle2,
    color: "text-green-500",
    border: "border-green-500/30",
  },
  error: {
    icon: XCircle,
    color: "text-red-500",
    border: "border-red-500/30",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-yellow-500",
    border: "border-yellow-500/30",
  },
  info: {
    icon: Info,
    color: "text-blue-500",
    border: "border-blue-500/30",
  },
};

function Toast({ toast, onRemove }) {
  const style = toastStyles[toast.type] || toastStyles.info;
  const Icon = style.icon;

  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, toast.duration || 3000);

    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, onRemove]);

  return (
    <div
      className={`flex sticky z-[9999] top-5 right-5 items-center gap-3 min-w-[280px] max-w-sm p-4
      bg-white dark:bg-zinc-900 border ${style.border}
      rounded-xl shadow-lg animate-in slide-in-from-right-5`}
    >
      <Icon className={`${style.color} shrink-0`} size={22} />

      <p className="flex-1 text-sm text-zinc-800 dark:text-zinc-100">
        {toast.message}
      </p>

      <button
        onClick={() => onRemove(toast.id)}
        className="text-zinc-400 hover:text-zinc-700 dark:hover:text-white"
      >
        <X size={18} />
      </button>
    </div>
  );
}

export default Toast;
