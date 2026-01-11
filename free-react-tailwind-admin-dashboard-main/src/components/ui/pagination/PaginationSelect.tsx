// src/components/common/PaginationSelect.tsx
import { cn } from "@/lib/utils";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface PaginationSelectProps {
    value: number;
    options: number[];
    onChange: (val: number) => void;
    disabled?: boolean;
}

/**
 * =================================================================================================
 * 🧩 FILE: PAGINATION SELECT (MOLECULE)
 * =================================================================================================
 * * 🎯 MỤC ĐÍCH (GOAL):
 * - Component Dropdown tùy chỉnh thay thế cho thẻ <select> mặc định.
 * - Dùng để chọn "Số hàng mỗi trang" (Page Size).
 * * * ⚙️ CƠ CHẾ HOẠT ĐỘNG (MECHANISM):
 * - Mounting: Khởi tạo state `isOpen` và `menuPosition`.
 * - Updating:
 * + Khi click mở: Tính toán vị trí (`menuPosition`) xem nên xổ lên hay xuống.
 * + Khi chọn item: Gọi `onChange` -> Parent update `pageSize` -> Re-render với value mới.
 * - Syncing: Controlled component qua prop `value`.
 * * * ✨ VISUAL EFFECTS & UX (HIỆU ỨNG & HÀNH VI):
 * - Auto Placement: Tự động xổ lên (Top) nếu bên dưới không đủ chỗ.
 * - Animation: Menu trượt ra (`scale-y-100`) và mờ dần (`opacity`). Icon xoay 180 độ.
 * - Hover Item: Nền xanh nhạt (`bg-brand-50`).
 * - Click Outside: Tự động đóng khi click ra ngoài.
 * * * ⚠️ LƯU Ý QUAN TRỌNG VỀ RENDER (RENDER TRIGGERS):
 * 1. Nguyên nhân khiến Component này Re-render:
 * - 🔄 State `isOpen`: Khi đóng/mở menu.
 * - 🔄 Props `value`: Khi Parent thay đổi Page Size.
 * * * 📝 HƯỚNG DẪN SỬ DỤNG (USAGE):
 * @example
 * <PaginationSelect value={10} options={[10, 20, 50]} onChange={setPageSize} />
 * =================================================================================================
 */

export function PaginationSelect({
    // 📥 PROPS DESTRUCTURING:
    value,      // 💎 Giá trị PageSize đang chọn.
    options,    // 📋 Danh sách các tùy chọn [10, 20, 50].
    onChange,   // 📞 Callback khi chọn.
    disabled    // 🚫 Vô hiệu hóa.
}: PaginationSelectProps) {
    // 🔄 State: Trạng thái mở/đóng
    const [isOpen, setIsOpen] = useState(false);
    // 🔄 State: Vị trí menu (top/bottom) để tránh bị che khuất
    const [menuPosition, setMenuPosition] = useState<'top' | 'bottom'>('bottom');
    const containerRef = useRef<HTMLDivElement>(null);

    // 🛡️ [LOGIC]: Xử lý Click outside để đóng menu
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // ⚡ [LOGIC]: Tính toán vị trí xổ lên hay xổ xuống dựa trên không gian màn hình
    useEffect(() => {
        if (isOpen && containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            const spaceBelow = window.innerHeight - rect.bottom;
            const spaceAbove = rect.top;
            const dropdownHeight = 200; // Ước lượng chiều cao menu

            // Ưu tiên xổ xuống (bottom) nếu đủ chỗ, nếu không thì xổ lên (top)
            if (spaceBelow < dropdownHeight && spaceAbove > spaceBelow) {
                setMenuPosition('top');
            } else {
                setMenuPosition('bottom');
            }
        }
    }, [isOpen]);

    const handleSelect = (val: number) => {
        onChange(val);
        setIsOpen(false);
    };

    return (
        // [Layout]: Cố định width w-[70px] để UI đồng nhất
        <div className="relative w-[70px]" ref={containerRef}>
            {/* 🔘 TRIGGER BUTTON */}
            <button
                type="button"
                disabled={disabled}
                onClick={() => !disabled && setIsOpen(!isOpen)}
                // 🖌️ [TAILWIND DOCS]: Button Styles
                className={cn(
                    // [Layout]
                    "flex h-8 w-full items-center justify-between rounded-lg border px-2.5 text-sm font-medium shadow-sm",

                    // [Colors]
                    "bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300",
                    "dark:bg-gray-900 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800",

                    // [✨ Interaction: Focus]
                    "focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500",

                    // [✨ Animation]
                    "transition-all duration-200",

                    disabled && "cursor-not-allowed opacity-50 bg-gray-50"
                )}
            >
                <span className="truncate">{value}</span>
                <ChevronDown
                    // ✨ Animation: Xoay icon khi mở
                    className={cn(
                        "h-4 w-4 shrink-0 text-gray-400 transition-transform duration-300 ease-in-out",
                        isOpen && "rotate-180"
                    )}
                />
            </button>

            {/* 📂 DROPDOWN MENU */}
            <div
                // 🖌️ [TAILWIND DOCS]: Menu Styles
                className={cn(
                    // [Position & Layout]
                    "absolute left-0 z-50 w-full rounded-lg overflow-hidden border",

                    // [Colors]
                    "bg-white shadow-xl border-gray-100 dark:border-gray-700 dark:bg-gray-800",

                    // [✨ Animation Base]
                    "transition-all duration-300 ease-in-out",

                    // [✨ Logic Placement & Animation State]
                    menuPosition === 'bottom'
                        ? "top-full mt-1 origin-top"
                        : "bottom-full mb-1 origin-bottom",
                    isOpen
                        ? "max-h-60 opacity-100 scale-y-100 translate-y-0" // OPEN
                        : "max-h-0 opacity-0 scale-y-95 invisible",       // CLOSED

                    // [✨ Slide Effect when closing]
                    menuPosition === 'bottom' && !isOpen && "-translate-y-2",
                    menuPosition === 'top' && !isOpen && "translate-y-2"
                )}
            >
                <div className="py-1 max-h-60 overflow-y-auto custom-scrollbar">
                    {options.map((opt) => (
                        <div
                            key={opt}
                            onClick={() => handleSelect(opt)}
                            // 🖌️ [TAILWIND DOCS]: Option Item
                            className={cn(
                                // [Layout]
                                "relative cursor-pointer select-none py-2 pl-3 pr-2 text-sm truncate",

                                // [✨ Interaction]
                                "transition-colors duration-150",

                                // [Conditional Style: Selected vs Normal]
                                opt === value
                                    ? "bg-brand-50 text-brand-600 font-medium dark:bg-brand-500/10 dark:text-brand-400"
                                    : "text-gray-700 hover:bg-brand-50 dark:text-gray-300 dark:hover:bg-brand-500/10"
                            )}
                        >
                            {opt}
                            {/* Icon Check chỉ hiện khi được chọn */}
                            {opt === value && (
                                <span className="absolute right-1 top-1/2 -translate-y-1/2 text-brand-600 dark:text-brand-400">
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