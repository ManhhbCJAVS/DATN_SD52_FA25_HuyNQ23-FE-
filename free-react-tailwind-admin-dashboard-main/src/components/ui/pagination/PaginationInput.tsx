import { cn } from "@/lib/utils";
import React from "react";

/**
 * =================================================================================================
 * 🧩 FILE: PAGINATION INPUT (ATOM)
 * =================================================================================================
 * * 🎯 MỤC ĐÍCH (GOAL):
 * - Input nhập liệu số chuyên dụng (Strict Numeric Input).
 * - Dùng để nhập số trang cần nhảy tới (Go to page).
 * * * ⚙️ CƠ CHẾ HOẠT ĐỘNG (MECHANISM):
 * - Component này hoạt động như một Uncontrolled Component (nếu dùng ref) hoặc Controlled (nếu truyền value).
 * - Tự động chặn các ký tự không hợp lệ trước khi giá trị update vào state.
 * * * ✨ VISUAL EFFECTS & UX (HIỆU ỨNG & HÀNH VI):
 * - Appearance: Ẩn nút tăng giảm (spinner) xấu xí mặc định của trình duyệt.
 * - Focus: Viền xanh (`border-brand-500`) + Ring mờ (`ring-brand-500/20`).
 * - Error: Viền đỏ (`border-red-500`) khi nhập lỗi.
 * * * ⚠️ LƯU Ý QUAN TRỌNG VỀ RENDER (RENDER TRIGGERS):
 * 1. Nguyên nhân khiến Component này Re-render:
 * - 🔄 Props `value` thay đổi: Khi người dùng gõ số hợp lệ -> Parent update state -> Re-render.
 * - 🔄 Props `isError` thay đổi: Khi Parent báo lỗi (VD: nhập số quá lớn).
 * * * 🚫 LỖI THƯỜNG GẶP (COMMON PITFALLS):
 * - Lỗi: Không chặn `e` hoặc `.` dẫn đến input type="number" bị lỗi NaN.
 * -> Giải pháp: Logic `handleKeyDown` bên dưới đã xử lý việc này.
 * * * 📝 HƯỚNG DẪN SỬ DỤNG (USAGE):
 * @example
 * <PaginationInput value={page} onChange={handleChange} isError={isError} />
 * =================================================================================================
 */

interface PaginationInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    isError?: boolean;
}

export const PaginationInput = React.forwardRef<HTMLInputElement, PaginationInputProps>(
    ({
        // 📥 PROPS DESTRUCTURING:
        className,
        isError, // ⚠️ Trạng thái lỗi (True -> Viền đỏ)
        ...props // 📦 Các props khác (value, onChange...)
    }, ref) => {

        // 🛡️ [LOGIC]: Chặn ký tự không hợp lệ ngay từ lúc nhấn phím (Trước khi value thay đổi)
        const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
            const invalidChars = ["-", "+", "e", "E", ".", ","];

            // 1. Chặn các ký tự đặc biệt (số âm, số thập phân, mũ)
            if (invalidChars.includes(e.key)) {
                e.preventDefault();
                return;
            }

            // 2. Chặn số 0 nếu là ký tự đầu tiên (Tránh trường hợp trang 0 hoặc 01)
            if (e.key === '0' && e.currentTarget.value.length === 0) {
                e.preventDefault();
            }

            props.onKeyDown?.(e);
        };

        // 🛡️ [LOGIC]: Chặn Paste nội dung không phải số (Anti-Paste)
        const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
            const pasteData = e.clipboardData.getData('text');
            // Regex kiểm tra toàn bộ chuỗi phải là số nguyên dương
            if (!/^\d+$/.test(pasteData)) {
                e.preventDefault();
            }
        };

        return (
            <input
                ref={ref}
                type="number"
                min={1}
                inputMode="numeric" // 📱 Hiện bàn phím số trên Mobile
                onKeyDown={handleKeyDown}
                onPaste={handlePaste}
                // 🖌️ [TAILWIND DOCS]: Input Styling
                className={cn(
                    // [Layout & Shape]
                    "flex h-8 w-full rounded-lg border px-2 py-1 text-sm text-center font-semibold shadow-sm",

                    // [Colors]
                    "bg-transparent border-gray-200 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100",

                    // [✨ Interaction & Effects]
                    "transition-all duration-200", // Đổi màu mượt
                    "placeholder:text-gray-400 focus:outline-none",
                    "hover:border-brand-400", // Hover: Viền xanh nhẹ

                    // [✨ Focus State]
                    "focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20", // Focus: Viền xanh + Ring

                    // [✨ Error State]
                    isError && "border-red-500 text-red-600 focus:border-red-500 focus:ring-red-500/20",

                    // [✨ Disabled State]
                    "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-50",

                    // [CSS Hack]: Ẩn nút spinner (mũi tên tăng giảm) mặc định của browser
                    "[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",

                    className
                )}
                {...props}
            />
        );
    }
);