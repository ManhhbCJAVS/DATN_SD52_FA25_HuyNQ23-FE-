import { cn } from "@/lib/utils";
import React from "react";

/**
 * =================================================================================================
 * 🧩 FILE: PAGINATION BUTTON (ATOM)
 * =================================================================================================
 * * 🎯 MỤC ĐÍCH (GOAL):
 * - Component nút bấm đơn lẻ dùng trong thanh phân trang.
 * - Chuẩn hóa giao diện cho các trạng thái: Normal, Active, Disabled, Hover.
 * * * ⚙️ CƠ CHẾ HOẠT ĐỘNG (MECHANISM):
 * - Mounting: Render button thuần túy.
 * - Updating: Chỉ re-render khi props thay đổi.
 * - Syncing: Stateless component.
 * * * ✨ VISUAL EFFECTS & UX (HIỆU ỨNG & HÀNH VI):
 * - Trạng thái Tương tác:
 * + Hover: Nền xám nhạt (`bg-brand-50`) và chữ xanh (`text-brand-600`) để mời gọi click.
 * + Focus: Có vòng Ring (`ring-2`) bao quanh khi Tab tới -> Hỗ trợ A11y.
 * + Active (Trang hiện tại): Nền xanh đậm (`bg-brand-600`), chữ trắng, bóng đổ nhẹ.
 * + Pressed: Hiệu ứng nhún nhẹ (`scale-95`) tạo cảm giác vật lý (Tactile feedback).
 * + Disabled: Mờ đi (`opacity-50`), con trỏ `not-allowed`.
 * - Animation: Transition tất cả thuộc tính trong 200ms (Mượt mà).
 * * * ⚠️ LƯU Ý QUAN TRỌNG VỀ RENDER (RENDER TRIGGERS):
 * 1. Nguyên nhân khiến Component này Re-render:
 * - 🔄 Props `isActive`: Khi người dùng chuyển trang, nút cũ mất active, nút mới active -> Cả 2 re-render.
 * - 🔄 Props `disabled`: Khi ở trang đầu/cuối, nút Prev/Next bị disable -> Re-render.
 * * * 📝 HƯỚNG DẪN SỬ DỤNG (USAGE):
 * @example
 * <PaginationBtn isActive={true} onClick={() => goto(1)}>1</PaginationBtn>
 * =================================================================================================
 */

interface PaginationBtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    isActive?: boolean; // Trạng thái: Có phải là trang đang xem không?
    className?: string; // Class tùy chỉnh thêm
    children: React.ReactNode;
}

export const PaginationBtn: React.FC<PaginationBtnProps> = ({
    // 📥 PROPS DESTRUCTURING:
    onClick,    // 📞 Callback xử lý click.
    disabled,   // 🚫 Trạng thái vô hiệu hóa (VD: Trang 1 thì nút Prev bị disable).
    isActive = false, // ✅ Trạng thái Active (Visual highlight).
    children,   // 📝 Nội dung nút (Số trang hoặc Icon).
    className,  // 🖌️ Class custom.
    ...props    // 📦 Các props còn lại của button HTML.
}) => {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            // 🖌️ [TAILWIND DOCS]: Button Anatomy
            className={cn(
                // [Layout & Shape]
                "group relative inline-flex h-8 w-8 items-center justify-center rounded-lg",

                // [Typography]
                "text-sm font-medium",

                // [✨ Animation & Effects]
                "transition-all duration-200", // Chuyển động mượt

                // [✨ Interaction: Focus - A11y]
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2",

                // [✨ Interaction: Disabled]
                "disabled:cursor-not-allowed disabled:opacity-50",

                // [✨ Interaction: Pressed]
                // Chỉ nhún xuống khi click nếu không bị disabled
                "enabled:active:scale-95",

                // [✨ Conditional Styles: Active vs Normal]
                isActive
                    ? "bg-brand-600 text-white shadow-md hover:bg-brand-700 shadow-brand-500/20" // Active: Nổi bật, nền xanh
                    : "bg-transparent text-gray-600 hover:bg-brand-50 hover:text-brand-600 dark:text-gray-300 dark:hover:bg-brand-500/10 dark:hover:text-brand-400", // Normal: Chìm, Hover mới hiện màu

                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};