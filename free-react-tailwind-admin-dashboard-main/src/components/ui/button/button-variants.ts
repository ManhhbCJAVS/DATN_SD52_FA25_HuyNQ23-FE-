import { cva } from "class-variance-authority";

/**
 * ============================================================================
 * 🎨 CONFIG: Button Design System (Style Configuration)
 * ============================================================================
 * * 🎯 MỤC ĐÍCH (GOAL):
 * - Định nghĩa "Single Source of Truth" cho toàn bộ giao diện Button trong dự án.
 * - Tách biệt logic CSS ra khỏi Logic React Component để tránh lỗi Fast Refresh của Vite.
 * - Cung cấp một bộ từ điển (Dictionary) các biến thể nút bấm chuẩn hóa.
 * * * ⚙️ CƠ CHẾ HOẠT ĐỘNG (MECHANISM):
 * - File này xuất ra một hàm `buttonVariants`.
 * - Hàm này nhận vào input là { variant, size } và trả về chuỗi class Tailwind tương ứng.
 * - [DESIGN DECISION]: Chúng ta áp dụng chiến lược "Input-Like Default":
 * + Nút mặc định (variant='default') sẽ trông giống ô Input (nền trắng, viền xám).
 * + Nút hành động chính (variant='primary') sẽ có màu đặc (Solid Color).
 * * * ⚠️ LƯU Ý CHO DEVELOPER:
 * - KHÔNG sửa trực tiếp class Tailwind trong file Component (`Button.tsx`).
 * - Mọi thay đổi về màu sắc/kích thước PHẢI được thực hiện tại file này để đảm bảo đồng bộ.
 * * * 📝 HƯỚNG DẪN SỬ DỤNG:
 * import { buttonVariants } from "./button-variants"
 * const classes = buttonVariants({ variant: "primary", size: "lg" })
 * ============================================================================
 */

export const buttonVariants = cva(
    // --------------------------------------------------------------------------
    // 1. BASE STYLES (CỐT CÁCH): Áp dụng cho TẤT CẢ các nút
    // --------------------------------------------------------------------------
    [
        "inline-flex items-center justify-center", // Layout: Căn giữa nội dung
        "whitespace-nowrap", // 🛡️ UI Guard: Chống vỡ layout khi text quá dài
        "rounded-md", // Bo góc chuẩn (6px)
        "text-sm font-medium", // Typography: 14px, Weight 500
        "ring-offset-background", // A11y: Khoảng cách vòng focus

        // 🛡️ [LAYOUT STABILITY]: Luôn có border
        // Tại sao? Để tránh hiện tượng "Layout Shift" (nhảy giao diện) khi chuyển
        // từ nút có viền sang nút không viền. Ta dùng border cho tất cả,
        // nút nào không cần viền thì set border-transparent.
        "border",

        // ⚡ [INTERACTION]: Hiệu ứng tương tác vật lý
        "transition-all duration-200", // Đồng bộ tốc độ với InputField
        "active:scale-95", // 👇 Haptic Feedback: Nhún nhẹ khi click
        "hover:shadow-md", // ✨ Depth: Nổi lên khi hover

        // ♿ [ACCESSIBILITY]: Trạng thái Focus (Dùng phím Tab)
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",

        // 🚫 [DISABLED STATE]: Trạng thái vô hiệu hóa
        "disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none",
    ].join(" "),
    {
        variants: {
            // --------------------------------------------------------------------------
            // 2. VARIANT (MÀU SẮC & NGỮ NGHĨA)
            // --------------------------------------------------------------------------
            variant: {
                // 🟢 DEFAULT: Input Style (Theo yêu cầu dự án)
                // - Mục đích: Đồng bộ thị giác với các ô nhập liệu.
                // - Hành vi: Bình thường xám, Hover vào chuyển xanh (Brand Color).
                default: "bg-background border-input hover:border-brand-500 hover:text-brand-600 text-gray-700",

                // 🔵 PRIMARY: Solid Style (Hành động chính)
                // - Mục đích: CTA (Call To Action) - Nút quan trọng nhất trang (Tạo, Lưu).
                // - Lưu ý: Dùng border-transparent để giữ kích thước bằng nút default.
                primary: "bg-brand-600 text-white border-transparent hover:bg-brand-700 shadow-sm hover:shadow-brand-500/25",

                // 🔴 DESTRUCTIVE: Danger Style
                // - Mục đích: Xóa, Hủy bỏ, Đăng xuất.
                destructive: "bg-destructive text-destructive-foreground border-transparent hover:bg-destructive/90",

                // 🔘 SECONDARY: Muted Style
                // - Mục đích: Các hành động phụ, ít quan trọng.
                secondary: "bg-secondary text-secondary-foreground border-transparent hover:bg-secondary/80",

                // 👻 GHOST: Clean Style
                // - Mục đích: Nút trong bảng (Table Actions), Dropdown trigger.
                // - Hành vi: Trong suốt, hover mới hiện nền.
                ghost: "border-transparent hover:bg-brand-50 hover:text-brand-600 hover:shadow-none",

                // 🔗 LINK: Anchor Style
                // - Mục đích: Nhìn giống text link nhưng behavior là button.
                link: "text-primary underline-offset-4 hover:underline border-transparent hover:shadow-none",
            },

            // --------------------------------------------------------------------------
            // 3. SIZE (KÍCH THƯỚC)
            // --------------------------------------------------------------------------
            size: {
                // Chuẩn mực (40px) - Dùng cho nút chính, form submit
                default: "h-10 px-4 py-2",

                // Nhỏ gọn (36px) - Dùng cho Filter, Toolbar, Table Header
                sm: "h-9 rounded-md px-3",

                // Lớn (44px) - Dùng cho Landing page hoặc Mobile touch target
                lg: "h-11 rounded-md px-8",

                // Vuông (36x36) - Chỉ dùng khi nút CHỈ CÓ ICON (Sửa/Xóa)
                icon: "h-9 w-9",
            },
        },
        // 4. FALLBACK CONFIG
        // Nếu không truyền props, đây là giá trị mặc định được áp dụng.
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);