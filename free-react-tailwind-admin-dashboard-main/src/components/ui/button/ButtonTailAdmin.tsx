import { ReactNode } from "react";

/**
 * ============================================================================
 * 🧱 COMPONENT: ButtonTailAdmin (Admin Specific Button)
 * ============================================================================
 * * 🎯 MỤC ĐÍCH (GOAL):
 * - Button chuyên dụng cho giao diện Admin (TailAdmin).
 * - Hỗ trợ Icon ở đầu (startIcon) hoặc cuối (endIcon) một cách tường minh.
 * - Cấu hình đơn giản, dễ đọc cho người mới bắt đầu.
 * * * ⚙️ CƠ CHẾ HOẠT ĐỘNG (MECHANISM):
 * - Sử dụng các Object Mapping (sizeClasses, variantClasses) để map props sang Tailwind class.
 * - Sử dụng Template Literal để nối chuỗi class.
 * * * ⚠️ LƯU Ý:
 * - Không sử dụng `cn` (tailwind-merge) nên nếu truyền `className` trùng lặp (ví dụ `bg-red-500` đè `bg-brand-500`),
 * Tailwind có thể không render đúng như ý muốn. Cần cẩn thận khi override style.
 * * * 📝 HƯỚNG DẪN SỬ DỤNG:
 * <Button variant="outline" startIcon={<PlusIcon />}>Thêm mới</Button>
 * ============================================================================
 */

interface ButtonProps {
  children: ReactNode; // 📥 Nội dung bên trong nút
  size?: "sm" | "md"; // 📏 Kích thước (giới hạn 2 loại)
  variant?: "primary" | "outline"; // 🎨 Màu sắc (giới hạn 2 loại)
  startIcon?: ReactNode; // 🖼️ Icon bên trái text
  endIcon?: ReactNode; // 🖼️ Icon bên phải text
  onClick?: () => void; // 🎮 Sự kiện click
  disabled?: boolean; // 🚫 Trạng thái vô hiệu hóa
  className?: string; // 🎨 Class tùy chỉnh thêm (Cẩn thận conflict)
}

const Button: React.FC<ButtonProps> = ({
  children,
  size = "md", // Default size
  variant = "primary", // Default variant
  startIcon,
  endIcon,
  onClick,
  className = "",
  disabled = false,
}) => {

  // ⚙️ [MAP] Định nghĩa Size Styles
  const sizeClasses = {
    sm: "px-4 py-3 text-sm", // Nhỏ
    md: "px-5 py-3.5 text-sm", // Vừa
  };

  // ⚙️ [MAP] Định nghĩa Color Styles
  const variantClasses = {
    primary:
      "bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300",
    outline:
      "bg-white text-gray-700 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-white/[0.03] dark:hover:text-gray-300",
  };

  return (
    <button
      // 🎨 Nối chuỗi class thủ công:
      // 1. Style chung (flex, rounded...)
      // 2. Class tùy chỉnh từ ngoài (className)
      // 3. Style kích thước (sizeClasses)
      // 4. Style màu sắc (variantClasses)
      // 5. Style disabled (nếu có)
      className={`inline-flex items-center justify-center gap-2 rounded-lg transition ${className} ${sizeClasses[size]
        } ${variantClasses[variant]} ${disabled ? "cursor-not-allowed opacity-50" : ""
        }`}
      onClick={onClick}
      disabled={disabled}
    >
      {/* 🖼️ Render Start Icon nếu có */}
      {startIcon && <span className="flex items-center">{startIcon}</span>}

      {/* 📥 Nội dung chính */}
      {children}

      {/* 🖼️ Render End Icon nếu có */}
      {endIcon && <span className="flex items-center">{endIcon}</span>}
    </button>
  );
};

export default Button;