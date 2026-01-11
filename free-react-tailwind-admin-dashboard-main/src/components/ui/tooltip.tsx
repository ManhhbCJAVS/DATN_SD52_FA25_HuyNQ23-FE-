// src/components/ui/tooltip.tsx

import * as TooltipPrimitive from "@radix-ui/react-tooltip"
import * as React from "react"

// Import hàm `cn` chúng ta vừa tạo ở trên để xử lý class CSS
import { cn } from "@/lib/utils"

/**
 * TooltipProvider
 * ---
 * @overview
 * Component cung cấp context cho toàn bộ hệ thống Tooltip.
 * Thường bao bọc ở cấp cao nhất hoặc quanh nhóm Tooltip để quản lý trạng thái delay chung.
 */
const TooltipProvider = TooltipPrimitive.Provider

/**
 * Tooltip (Root)
 * ---
 * @overview
 * Component gốc chứa logic của một Tooltip cụ thể.
 * Nhận các props như `delayDuration` (thời gian chờ trước khi hiện).
 */
const Tooltip = TooltipPrimitive.Root

/**
 * TooltipTrigger
 * ---
 * @overview
 * Phần tử sẽ kích hoạt Tooltip khi người dùng hover hoặc focus vào.
 * Thường bọc quanh một Button, Icon hoặc Text.
 */
const TooltipTrigger = TooltipPrimitive.Trigger

/**
 * TooltipContent
 * ---
 * @overview
 * Phần nội dung hiển thị bên trong hộp thoại Tooltip (cái bong bóng hiện ra).
 * * @features
 * - Có sẵn animation (fade-in, zoom-in).
 * - Tự động căn chỉnh vị trí (sideOffset).
 * - Có style nền tối/sáng tùy theo theme (bg-popover).
 */
const TooltipContent = React.forwardRef<
    React.ElementRef<typeof TooltipPrimitive.Content>,
    React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
    <TooltipPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        className={cn(
            // Các class CSS mặc định cho Tooltip:
            "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md",
            "animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
            "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
            // Class người dùng truyền vào sẽ ghi đè class mặc định (nếu trùng)
            className
        )}
        {...props}
    />
))
TooltipContent.displayName = TooltipPrimitive.Content.displayName

// Export ra để dùng ở nơi khác (như trong CopyableCell.tsx)
export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger }

