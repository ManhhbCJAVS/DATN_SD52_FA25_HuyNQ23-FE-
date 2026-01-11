import { cn } from "@/lib/utils";
import { Check, Minus } from "lucide-react"; // Import thêm icon Minus
import * as React from "react";

// Cập nhật Type: checked có thể là boolean hoặc chuỗi "indeterminate"
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'checked'> {
    checked?: boolean | "indeterminate";
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
    ({ className, checked, ...props }, ref) => {
        // Xác định trạng thái
        const isChecked = checked === true;
        const isIndeterminate = checked === "indeterminate";

        // Ref nội bộ để thao tác DOM (nếu cần thiết cho accessibility)
        const innerRef = React.useRef<HTMLInputElement>(null);

        // Kết hợp ref từ bên ngoài và ref nội bộ
        React.useImperativeHandle(ref, () => innerRef.current!, []);

        React.useEffect(() => {
            if (innerRef.current) {
                // Cập nhật thuộc tính indeterminate của thẻ input thật (cho trình đọc màn hình)
                innerRef.current.indeterminate = isIndeterminate;
            }
        }, [isIndeterminate]);

        return (
            <div className="relative flex items-center justify-center w-4 h-4">
                <input
                    type="checkbox"
                    ref={innerRef}
                    // Nếu là true hoặc indeterminate thì đều coi là "active" để tô màu nền
                    checked={isChecked || isIndeterminate}
                    className={cn(
                        // Base Styles
                        "peer h-4 w-4 shrink-0 appearance-none rounded-[4px] shadow-sm transition-all duration-100 ease-out cursor-pointer",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",

                        // Default (Unchecked)
                        "border-2 border-slate-400 bg-white dark:border-slate-500 dark:bg-slate-950",

                        // Active State (Checked OR Indeterminate) -> Nền xanh, viền xanh
                        // class "checked:" của Tailwind chỉ hoạt động khi checked=true
                        // nên ta dùng điều kiện JS để ép class khi (isChecked || isIndeterminate)
                        (isChecked || isIndeterminate) && "border-blue-600 bg-blue-600 dark:border-blue-500 dark:bg-blue-500",

                        className
                    )}
                    {...props}
                />

                {/* 1. Icon Dấu Tích (Chỉ hiện khi Check All) */}
                <Check
                    className={cn(
                        "pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-3 text-white transition-all duration-200",
                        isChecked ? "opacity-100 scale-100" : "opacity-0 scale-50"
                    )}
                    strokeWidth={3.5}
                />

                {/* 2. Icon Gạch Ngang (Chỉ hiện khi Indeterminate - Chọn 1 vài dòng) */}
                <Minus
                    className={cn(
                        "pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-3 text-white transition-all duration-200",
                        isIndeterminate ? "opacity-100 scale-100" : "opacity-0 scale-50"
                    )}
                    strokeWidth={3.5}
                />
            </div>
        )
    }
)
Checkbox.displayName = "Checkbox"
export { Checkbox };

