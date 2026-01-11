// src/components/ui/Select.tsx
import { cn } from "@/lib/utils";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// 1. Định nghĩa kiểu dữ liệu cho một lựa chọn
export interface SelectOption {
    label: string | number; // Hiển thị ra ngoài (VD: "Hoạt động", "10")
    value: string | number; // Giá trị logic (VD: "ACTIVE", 10)
}

interface SelectProps {
    value: string | number;           // Giá trị hiện tại đang chọn
    options: SelectOption[];          // Danh sách lựa chọn
    onChange: (val: any) => void;     // Callback khi chọn
    placeholder?: string;             // Text mờ khi chưa chọn gì
    disabled?: boolean;
    className?: string;               // 🎨 [QUAN TRỌNG]: Để chỉnh độ rộng từ bên ngoài
}

/**
 * ============================================================================
 * 🧱 COMPONENT: Select (Reusable Dropdown)
 * ============================================================================
 * * 🎯 MỤC ĐÍCH:
 * - Component chọn đơn (Single Select) thay thế native select.
 * - Tái sử dụng cho cả Pagination (chọn size) và Filter (chọn trạng thái).
 * * ⚙️ LINH HOẠT (FLEXIBILITY):
 * - Width động: Nhận `className` để custom độ rộng (w-full, w-40...).
 * - Data động: Nhận `label/value` để hiển thị text tùy ý.
 * ============================================================================
 */
export function Select({
    value,
    options,
    onChange,
    placeholder = "Chọn...",
    disabled,
    className // 📥 Nhận class độ rộng từ cha
}: SelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [menuPosition, setMenuPosition] = useState<'top' | 'bottom'>('bottom');
    const containerRef = useRef<HTMLDivElement>(null);

    // Tìm option hiện tại để hiển thị label
    const selectedOption = options.find(opt => opt.value === value);

    // Xử lý Click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Logic tính toán vị trí xổ (Giữ nguyên logic thông minh cũ của bạn)
    useEffect(() => {
        if (isOpen && containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            const spaceBelow = window.innerHeight - rect.bottom;
            const spaceAbove = rect.top;
            const dropdownHeight = 200;

            if (spaceBelow < dropdownHeight && spaceAbove > spaceBelow) {
                setMenuPosition('top');
            } else {
                setMenuPosition('bottom');
            }
        }
    }, [isOpen]);

    const handleSelect = (val: any) => {
        onChange(val);
        setIsOpen(false);
    };

    return (
        // 🎨 [FIX]: Xóa w-[70px] cứng, thay bằng `className` truyền vào & mặc định min-w
        <div className={cn("relative min-w-[70px]", className)} ref={containerRef}>
            {/* TRIGGER BUTTON */}
            <button
                type="button"
                disabled={disabled}
                onClick={() => !disabled && setIsOpen(!isOpen)}
                className={cn(
                    "flex h-9 w-full items-center justify-between rounded-lg border px-3 text-sm font-medium shadow-sm transition-all duration-200",
                    "bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300",
                    "focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500",
                    "dark:bg-gray-900 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800",
                    disabled && "cursor-not-allowed opacity-50 bg-gray-50"
                )}
            >
                <span className="truncate">
                    {selectedOption ? selectedOption.label : <span className="text-gray-400">{placeholder}</span>}
                </span>
                <ChevronDown
                    className={cn(
                        "ml-2 h-4 w-4 shrink-0 text-gray-400 transition-transform duration-300 ease-in-out",
                        isOpen && "rotate-180"
                    )}
                />
            </button>

            {/* DROPDOWN MENU */}
            <div
                className={cn(
                    "absolute left-0 z-50 w-full rounded-lg bg-white shadow-xl border border-gray-100 dark:border-gray-700 dark:bg-gray-800 overflow-hidden transition-all duration-300 ease-in-out",
                    menuPosition === 'bottom' ? "top-full mt-1 origin-top" : "bottom-full mb-1 origin-bottom",
                    isOpen
                        ? "max-h-60 opacity-100 scale-y-100 translate-y-0"
                        : "max-h-0 opacity-0 scale-y-95 invisible",
                    menuPosition === 'bottom' && !isOpen && "-translate-y-2",
                    menuPosition === 'top' && !isOpen && "translate-y-2"
                )}
            >
                <div className="py-1 max-h-60 overflow-y-auto custom-scrollbar">
                    {options.map((opt) => (
                        <div
                            key={opt.value}
                            onClick={() => handleSelect(opt.value)}
                            className={cn(
                                "relative cursor-pointer select-none py-2 pl-3 pr-8 text-sm transition-colors duration-150 truncate",
                                opt.value === value
                                    ? "bg-brand-50 text-brand-600 font-medium dark:bg-brand-500/10 dark:text-brand-400"
                                    : "text-gray-700 hover:bg-brand-50 dark:text-gray-300 dark:hover:bg-brand-500/10"
                            )}
                        >
                            {opt.label}
                            {opt.value === value && (
                                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-brand-600 dark:text-brand-400">
                                    <Check className="h-3.5 w-3.5" />
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}