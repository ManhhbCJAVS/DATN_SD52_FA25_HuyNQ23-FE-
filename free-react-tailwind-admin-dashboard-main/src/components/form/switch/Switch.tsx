import { motion } from "framer-motion"; // Tận dụng thư viện có sẵn
import { Check, Loader2, X } from "lucide-react"; // Icon từ lucide-react
import { useState } from "react";

interface SwitchProps {
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  isLoading?: boolean; // [MỚI] Thêm prop này
  onChange?: (checked: boolean) => void;
  color?: "blue" | "gray";
}

const Switch: React.FC<SwitchProps> = ({
  label,
  checked,
  defaultChecked = false,
  disabled = false,
  isLoading = false, // Mặc định false
  onChange,
  color = "blue",
}) => {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const currentChecked = isControlled ? checked : internalChecked;

  const handleToggle = () => {
    // Chặn click khi đang disabled HOẶC đang loading
    if (disabled || isLoading) return;

    const newCheckedState = !currentChecked;

    if (!isControlled) {
      setInternalChecked(newCheckedState);
    }
    if (onChange) {
      onChange(newCheckedState);
    }
  };

  // Logic màu nền
  const backgroundColorClass =
    color === "blue"
      ? currentChecked
        ? "bg-emerald-500" // Xanh khi bật
        : "bg-gray-200 dark:bg-white/10" // Xám khi tắt
      : currentChecked
        ? "bg-gray-800"
        : "bg-gray-200";

  return (
    <label
      className={`flex cursor-pointer select-none items-center gap-3 text-sm font-medium ${disabled || isLoading ? "cursor-not-allowed opacity-70" : "text-gray-700 dark:text-gray-400"
        }`}
      onClick={(e) => {
        e.stopPropagation();
        handleToggle();
      }}
    >
      <div className="relative">
        {/* TRACK (Thanh nền) */}
        <div
          className={`h-6 w-11 rounded-full p-1 flex items-center transition-colors duration-300 ${disabled ? "bg-gray-100 dark:bg-gray-800" : backgroundColorClass
            } ${currentChecked ? "justify-end" : "justify-start"}`}
        >
          {/* KNOB (Nút tròn) - Dùng Framer Motion để trượt mượt mà */}
          <motion.div
            layout // Tự động animate vị trí layout
            transition={{
              type: "spring",
              stiffness: 700,
              damping: 30,
            }}
            className="h-4 w-4 rounded-full bg-white shadow-md flex items-center justify-center text-emerald-600"
          >
            {/* LOGIC HIỂN THỊ ICON BÊN TRONG NÚT */}
            {isLoading ? (
              // 1. Trạng thái Loading: Hiện Spinner xoay
              <Loader2 className="h-3 w-3 animate-spin text-gray-400" />
            ) : currentChecked ? (
              // 2. Trạng thái Bật: Hiện dấu tích xanh
              <Check className="h-3 w-3 text-emerald-600" strokeWidth={3} />
            ) : (
              // 3. Trạng thái Tắt: Hiện dấu X xám (hoặc để trống nếu muốn tối giản)
              <X className="h-3 w-3 text-gray-300" strokeWidth={3} />
            )}
          </motion.div>
        </div>
      </div>

      {label && <span>{label}</span>}
    </label>
  );
};

export default Switch;