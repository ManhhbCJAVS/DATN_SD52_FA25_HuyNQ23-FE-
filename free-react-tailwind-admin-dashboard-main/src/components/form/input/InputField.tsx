import clsx from "clsx";
import type React from "react";
import { forwardRef } from "react";

/**
 * =================================================================================================
 * 🧩 FILE: BASE INPUT FIELD (ATOM)
 * =================================================================================================
 * * 🎯 MỤC ĐÍCH (GOAL):
 * - Component ô nhập liệu cơ bản, xử lý toàn bộ style và trạng thái (Focus, Error, Success).
 * - Tương thích hoàn toàn với React Hook Form nhờ `forwardRef`.
 * * * ⚙️ CƠ CHẾ HOẠT ĐỘNG (MECHANISM):
 * - Component Stateless (Chỉ hiển thị).
 * - Render thẻ `<input>` chuẩn HTML5.
 * * * ✨ VISUAL EFFECTS & UX (HIỆU ỨNG & HÀNH VI):
 * - Trạng thái Bình thường (Idle): Viền xám mỏng (`border-gray-300`).
 * - Hover: Viền chuyển xanh nhẹ (`border-brand-400`) để báo hiệu có thể tương tác.
 * - Focus (Active):
 * + Viền chuyển xanh đậm (`border-brand-600`).
 * + Xuất hiện Ring (vòng sáng) bao quanh (`ring-1 ring-brand-600/20`) tạo độ sâu.
 * + Animation: Transition màu sắc 200ms giúp trải nghiệm mượt mà.
 * - Error: Viền đỏ, hint text đỏ.
 * - Disabled: Nền xám, chữ mờ, con trỏ `not-allowed`.
 * * * ⚠️ LƯU Ý QUAN TRỌNG VỀ RENDER (RENDER TRIGGERS):
 * 1. Nguyên nhân khiến Component này Re-render:
 * - 🔄 Props thay đổi: Khi Parent đổi `value`, `error`, `disabled`...
 * * * 📝 HƯỚNG DẪN SỬ DỤNG (USAGE):
 * @example
 * <Input 
 * label="Email"
 * error={!!errors.email}
 * hint={errors.email?.message}
 * {...register("email")} // React Hook Form integration
 * />
 * =================================================================================================
 */

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  // Kế thừa toàn bộ props của input (onChange, onBlur, name, id...)
  className?: string;
  success?: boolean; // ✅ Trạng thái thành công
  error?: boolean;   // ⚠️ Trạng thái lỗi (Viền đỏ)
  hint?: string;     // 📝 Dòng chú thích nhỏ bên dưới
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      // 📥 PROPS DESTRUCTURING:
      className = "",
      disabled = false, // 🚫 Vô hiệu hóa
      success = false,  // ✅ Style xanh lá
      error = false,    // ⚠️ Style đỏ báo lỗi
      hint,             // 📝 Text gợi ý
      ...props          // 📦 Các props còn lại (quan trọng cho RHF)
    },
    ref // ⚓ Ref từ Parent (để focus hoặc đo đạc)
  ) => {

    // 🖌️ [TAILWIND DOCS]: Class Calculation Logic

    // 1. Base Styles (Cấu trúc nền tảng)
    const baseClasses = clsx(
      "h-10 w-full rounded-lg border px-4 py-2.5 text-sm", // [Layout & Shape]
      "outline-none transition-all duration-200 shadow-sm", // [✨ Effect] Transition mượt 200ms
      "placeholder:text-gray-400", // [Typography]
      "dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30" // [Dark Mode]
    );

    // 2. Interaction Styles (Chỉ áp dụng khi không Disabled)
    const interactionClasses = !disabled ? clsx(
      // [Normal State]
      "bg-transparent text-gray-900 border-gray-300",
      "dark:border-gray-700 dark:text-white/90",

      // [✨ Hover & Focus - THANH MẢNH]
      "hover:border-brand-400 focus:border-brand-400", // Hover: Viền xanh nhẹ
      "hover:bg-transparent hover:text-gray-900",

      // [✨ Focus + Hover - ĐIỂM NHẤN]
      "focus:hover:border-brand-600",
      "focus:hover:ring-1 focus:hover:ring-inset focus:hover:ring-brand-600/20", // Focus: Đổ bóng vào trong

      // [Dark Mode Interactions]
      "dark:hover:border-brand-400 dark:focus:border-brand-400",
      "dark:focus:hover:border-brand-500"
    ) : "";

    // 3. Disabled Styles (Khi bị vô hiệu hóa)
    const disabledClasses = disabled ? clsx(
      "text-gray-500 border-gray-200 bg-gray-50", // [Colors] Xám xịt
      "cursor-not-allowed opacity-60",            // [✨ Interaction] Không cho click
      "dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700"
    ) : "";

    // 4. Combine: Gộp tất cả lại
    const finalInputClasses = clsx(baseClasses, interactionClasses, disabledClasses, className);

    return (
      <div className="relative">
        {/* INPUT ELEMENT */}
        <input
          ref={ref} // ⚓ Gắn ref vào DOM thật
          className={finalInputClasses}
          disabled={disabled}
          {...props} // 📥 Spread props (value, onChange...)
        />

        {/* HINT TEXT / ERROR MESSAGE */}
        {hint && (
          <p
            className={clsx(
              "mt-1.5 text-xs font-medium",
              // Logic màu sắc cho hint
              error ? "text-error-500" : success ? "text-success-500" : "text-gray-500"
            )}
          >
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input"; // ⚠️ Bắt buộc cho forwardRef để DevTools hiển thị đúng tên

export default Input;