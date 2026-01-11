import { cn } from "@/lib/utils"
import { Slot } from "@radix-ui/react-slot"
import { type VariantProps } from "class-variance-authority"
import { Loader2 } from "lucide-react"
import * as React from "react"
// 🔄 IMPORT Style Config từ file riêng (Fix lỗi Fast Refresh)
import { buttonVariants } from "./button-variants"

/**
 * ============================================================================
 * 🧱 COMPONENT: Button (Unified System UI)
 * ============================================================================
 * * 🎯 MỤC ĐÍCH (GOAL):
 * - Component nút bấm thông minh, hỗ trợ đa hình (Polymorphism) và quản lý trạng thái.
 * - Tự động xử lý các logic UI phức tạp như Loading, Icon placement.
 * * * ⚙️ CƠ CHẾ HOẠT ĐỘNG (LIFECYCLE):
 * - Mounting: Nhận props -> Tính toán class CSS từ `buttonVariants` -> Render DOM.
 * - Updating: 
 * + Khi `isLoading` chuyển true -> Tự động disable nút & thay icon start bằng Spinner.
 * + Khi `asChild` là true -> Sử dụng `Slot` để merge props vào phần tử con (Pattern Radix UI).
 * * * ⚠️ TÁC ĐỘNG HIỆU NĂNG (PERFORMANCE):
 * - Sử dụng `React.forwardRef` để đảm bảo tương thích với các thư viện Form (React Hook Form) và Tooltip.
 * - Component này rất nhẹ (Stateless), chỉ re-render khi props thay đổi.
 * * * 📝 HƯỚNG DẪN SỬ DỤNG:
 * // 1. Nút chính (Solid Blue)
 * <Button variant="primary" onClick={...}>Lưu lại</Button>
 * * // 2. Nút phụ kèm Icon & Loading
 * <Button isLoading={isSubmitting} startIcon={<Plus />}>Thêm mới</Button>
 * * // 3. Biến nút thành thẻ Link (Polymorphism)
 * <Button asChild><a href="/home">Về trang chủ</a></Button>
 * ============================================================================
 */

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean;       // 🎭 Đa hình: Render như con của nó (VD: thẻ a, Link)
    startIcon?: React.ReactNode; // 🖼️ Icon nằm trước text
    endIcon?: React.ReactNode;   // 🖼️ Icon nằm sau text
    isLoading?: boolean;     // ⏳ Trạng thái chờ (Auto disable & show spinner)
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({
        className,
        variant,
        size,
        asChild = false,
        startIcon,
        endIcon,
        isLoading = false,
        children,
        disabled,
        ...props
    }, ref) => {
        // 🎭 [LOGIC] Polymorphism
        // Nếu asChild = true, dùng Slot để "nhường" quyền render cho thẻ con nhưng vẫn giữ style.
        // Nếu asChild = false, dùng thẻ <button> chuẩn HTML.
        const Comp = asChild ? Slot : "button"

        return (
            <Comp
                // 🎨 [STYLE MERGE]: 
                // 1. Lấy style gốc từ buttonVariants (dựa trên variant/size).
                // 2. Dùng `cn` để merge thông minh với className truyền từ ngoài (ghi đè nếu cần).
                className={cn(buttonVariants({ variant, size, className }))}

                // ⚡ [REF FORWARDING]: Gắn ref vào DOM thật để cha điều khiển (focus, measure...)
                ref={ref}

                // 🛡️ [GUARD]: Auto Disable
                // Nút bị khóa khi: prop disabled = true HOẶC đang trong trạng thái loading.
                disabled={isLoading || disabled}

                // 📥 Spread các props còn lại (onClick, type, id, aria-label...)
                {...props}
            >
                {/* 🔄 [LOADING LOGIC] */}
                {/* Nếu đang loading: Hiển thị Spinner xoay. */}
                {/* Nếu không: Hiển thị Start Icon (nếu có). */}
                {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    startIcon && <span className="mr-2 inline-flex">{startIcon}</span>
                )}

                {/* 📥 Nội dung chính của nút (Text) */}
                {children}

                {/* 🖼️ [ICON LOGIC] */}
                {/* End Icon chỉ hiện khi KHÔNG loading để giữ giao diện sạch sẽ */}
                {!isLoading && endIcon && (
                    <span className="ml-2 inline-flex">{endIcon}</span>
                )}
            </Comp>
        )
    }
)

// ⚠️ [DEV TOOLS]: Đặt tên hiển thị để dễ debug trong React DevTools
Button.displayName = "Button"

// 📤 Export Component để sử dụng
export { Button }

