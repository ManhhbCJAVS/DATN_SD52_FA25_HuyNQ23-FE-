import clsx from "clsx";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * =================================================================================================
 * 🧩 FILE: AVATAR SELECT COMPONENT (v2.1 - Enhanced UX Documentation)
 * =================================================================================================
 * * 🎯 MỤC ĐÍCH (GOAL):
 * - Cung cấp component chọn (Select) nâng cao, hỗ trợ hiển thị ảnh đại diện (Avatar).
 * - Tích hợp tìm kiếm (Search), xóa chọn (Clear) và điều hướng bàn phím (A11y) trọn vẹn.
 * * * ⚙️ CƠ CHẾ HOẠT ĐỘNG (MECHANISM):
 * - Mounting: Khởi tạo state đóng/mở (`isOpen`) và highlight index.
 * - Updating: 
 * + Khi gõ search: Update `searchQuery` -> Gọi `onSearch` -> Parent lọc data -> Re-render options.
 * + Khi dùng phím mũi tên: Update `highlightedIndex` để bôi nền item tương ứng.
 * - Syncing: Component là Controlled, luôn hiển thị item dựa trên prop `value` từ Parent.
 * * * ✨ VISUAL EFFECTS & UX (HIỆU ỨNG & HÀNH VI):
 * - Trạng thái Tương tác:
 * + Hover Item: Nền chuyển màu brand nhạt (`bg-brand-50`) để báo hiệu focus.
 * + Focus Trigger: Viền sáng lên và có ring xanh nhạt bao quanh.
 * + Disabled: Mờ đi (opacity-40), con trỏ chuyển thành `not-allowed`.
 * - Animation & Transition:
 * + Dropdown: Trượt xuống (Slide down) kết hợp Fade in. Thời gian: 300ms (Ease-in-out).
 * + Mũi tên: Xoay 180 độ mượt mà khi đóng/mở.
 * - Accessibility:
 * + Hỗ trợ phím Mũi tên Lên/Xuống để duyệt danh sách.
 * + Phím Enter/Tab để chọn. Esc để đóng.
 * * * ⚠️ LƯU Ý QUAN TRỌNG VỀ RENDER (RENDER TRIGGERS):
 * 1. Nguyên nhân khiến Component này Re-render:
 * - 🔄 State nội bộ: `isOpen`, `searchQuery`, `highlightedIndex` thay đổi liên tục khi tương tác.
 * - 🔄 Props `options`: Nếu Parent tạo mảng mới mỗi lần render -> Component con render lại.
 * - 🔄 Props `value`: Khi giá trị chọn thay đổi.
 * 2. Nguyên nhân khiến Parent Component Re-render:
 * - Component kích hoạt `onChange` (khi chọn) hoặc `onSearch` (khi gõ).
 * * * 🚫 LỖI THƯỜNG GẶP (COMMON PITFALLS):
 * - Lỗi: Không dùng `useMemo` cho `options` ở Parent, gây re-render không cần thiết.
 * - Lỗi: Quên chặn sự kiện (`stopPropagation`) ở nút xóa X, khiến dropdown vừa xóa vừa mở ra.
 * * * 📝 HƯỚNG DẪN SỬ DỤNG (USAGE):
 * @example
 * <AvatarSelect
 * value={selectedUser}
 * onChange={setSelectedUser}
 * options={users}
 * searchPlaceholder="Tìm nhân viên..."
 * />
 * =================================================================================================
 */

export interface Option {
    value: string;
    label: string;
    avatar?: string;
}

interface AvatarSelectProps {
    label?: string;
    options: Option[];
    value?: string;
    onChange: (value: string) => void;
    onSearch?: (keyword: string) => void;
    placeholder?: string;
    searchPlaceholder?: string;
    className?: string;
    disabled?: boolean;
}

// 🧱 Helper: Highlight text matches (Pure Component)
const HighlightText = ({ text, highlight }: { text: string; highlight: string }) => {
    if (!highlight.trim()) return <span>{text}</span>;
    const regex = new RegExp(`(${highlight})`, "gi");
    const parts = text.split(regex);
    return (
        <span>
            {parts.map((part, i) =>
                regex.test(part) ? (
                    <strong key={i} className="text-brand-600 dark:text-brand-400 font-bold">
                        {part}
                    </strong>
                ) : (<span key={i}>{part}</span>)
            )}
        </span>
    );
};

const AvatarSelect: React.FC<AvatarSelectProps> = ({
    // 📥 PROPS DESTRUCTURING:
    label,              // 🏷️ Nhãn hiển thị phía trên.
    options,            // 📋 Danh sách lựa chọn (Cần ổn định tham chiếu).
    value,              // 💎 Giá trị hiện tại (ID).
    onChange,           // 📞 Callback khi chọn item.
    onSearch,           // 📞 Callback khi gõ tìm kiếm.
    placeholder = "Select an option", // 📝 Text mờ khi chưa chọn.
    searchPlaceholder = "Search...",  // 📝 Text mờ trong ô search.
    className = "",     // 🖌️ Class tùy chỉnh container.
    disabled = false,   // 🚫 Trạng thái vô hiệu hóa.
}) => {
    // 🔄 State: Quản lý trạng thái mở menu
    const [isOpen, setIsOpen] = useState(false);
    // 🔄 State: Từ khóa tìm kiếm nội bộ
    const [searchQuery, setSearchQuery] = useState("");
    // 🔄 State: Index đang được focus bởi bàn phím/chuột
    const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

    const dropdownRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const selectedOption = options.find((opt) => opt.value === value);

    // 🔄 Effect: Reset highlight khi danh sách đổi hoặc đóng mở lại
    useEffect(() => {
        setHighlightedIndex(-1);
    }, [options, isOpen]);

    // 🔄 Effect: Xử lý click ra ngoài (Click Outside)
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);

        // ✨ UX: Auto-focus vào ô search khi mở menu để user gõ được ngay
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 50);
        }
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isOpen]);

    const handleSelect = (optionValue: string) => {
        onChange(optionValue);
        setIsOpen(false);
    };

    const handleClear = (e: React.MouseEvent) => {
        // 🛡️ Guard: Chặn nổi bọt sự kiện để không kích hoạt mở menu
        e.stopPropagation();
        onChange("");
        setIsOpen(false);
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const keyword = e.target.value;
        setSearchQuery(keyword);
        if (onSearch) {
            onSearch(keyword);
        }
    };

    // ♿ A11y: Xử lý bàn phím
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!isOpen) {
            if (e.key === "Enter" || e.key === "ArrowDown") {
                e.preventDefault();
                setIsOpen(true);
            }
            return;
        }

        switch (e.key) {
            case "ArrowDown":
                e.preventDefault();
                setHighlightedIndex((prev) =>
                    prev < options.length - 1 ? prev + 1 : 0
                );
                scrollIntoView((highlightedIndex + 1) % options.length);
                break;
            case "ArrowUp":
                e.preventDefault();
                setHighlightedIndex((prev) =>
                    prev > 0 ? prev - 1 : options.length - 1
                );
                scrollIntoView((highlightedIndex - 1 + options.length) % options.length);
                break;
            case "Enter":
            case "Tab":
                if (highlightedIndex >= 0 && options[highlightedIndex]) {
                    e.preventDefault();
                    handleSelect(options[highlightedIndex].value);
                }
                break;
            case "Escape":
                setIsOpen(false);
                break;
        }
    };

    const scrollIntoView = (index: number) => {
        if (listRef.current) {
            const item = listRef.current.children[index] as HTMLElement;
            if (item) item.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
    };

    return (
        <div className={`w-full ${className}`} ref={dropdownRef}>
            {label && (
                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                    {label}
                </label>
            )}

            <div className="relative mt-1">
                {/* 🔘 TRIGGER BUTTON */}
                <button
                    type="button"
                    disabled={disabled}
                    onClick={() => !disabled && setIsOpen(!isOpen)}
                    // 🖌️ [TAILWIND DOCS]: Trigger Button Style
                    className={clsx(
                        // [Layout]
                        "relative w-full flex items-center h-10 pl-3 pr-10 text-left",

                        // [Shape & Borders]
                        "rounded-lg border border-gray-300",

                        // [Colors]
                        "bg-transparent dark:border-gray-700 dark:bg-gray-900",

                        // [✨ Interaction & Effects]
                        "shadow-theme-xs", // Đổ bóng nhẹ
                        "focus:border-brand-300 focus:outline-hidden", // Focus: Đổi màu viền
                        "focus:ring-3 focus:ring-brand-500/20",       // Focus: Ring xanh mờ tạo chiều sâu

                        // [Disabled State]
                        disabled
                            ? "cursor-not-allowed bg-gray-100 opacity-40 dark:bg-gray-800" // Mờ đi, không click được
                            : "cursor-pointer"
                    )}
                >
                    <span className="flex items-center gap-3 truncate w-full">
                        {/* Logic hiển thị Avatar hoặc Ký tự đầu */}
                        {selectedOption?.avatar ? (
                            <img src={selectedOption.avatar} alt="" className="h-6 w-6 flex-shrink-0 rounded-full object-cover bg-gray-200" />
                        ) : selectedOption ? (
                            <span className="h-6 w-6 flex-shrink-0 rounded-full bg-brand-100 flex items-center justify-center text-xs font-bold text-brand-600">
                                {selectedOption.label.charAt(0)}
                            </span>
                        ) : null}

                        <span className={`block truncate ${!selectedOption ? "text-gray-400" : "text-gray-800 dark:text-white/90"}`}>
                            {selectedOption ? selectedOption.label : placeholder}
                        </span>
                    </span>

                    <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 gap-1">
                        {/* Nút Xóa (Clear) */}
                        {selectedOption && !disabled && (
                            <div
                                role="button"
                                onClick={handleClear}
                                className="pointer-events-auto p-1 rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-600 dark:hover:bg-gray-700 transition-colors"
                            >
                                <X className="h-4 w-4" />
                            </div>
                        )}
                        {/* Mũi tên chỉ thị */}
                        <ChevronDown
                            // ✨ Animation: Xoay 180 độ khi mở
                            className={`h-5 w-5 text-gray-400 transition-transform duration-300 ease-in-out ${isOpen ? "rotate-180" : ""}`}
                        />
                    </span>
                </button>

                {/* 📂 DROPDOWN MENU */}
                <div
                    // 🖌️ [TAILWIND DOCS]: Dropdown Container
                    className={clsx(
                        // [Layout & Position]
                        "absolute z-10 mt-1 w-full flex flex-col overflow-hidden origin-top",

                        // [Shape]
                        "rounded-lg shadow-lg border border-gray-200 dark:border-gray-700",

                        // [Colors]
                        "bg-white dark:bg-gray-800",

                        // [✨ Animation State]
                        "transition-all duration-300 ease-in-out", // Thời gian chuyển động 300ms
                        isOpen
                            ? "max-h-60 opacity-100 scale-y-100 translate-y-0 visible"  // OPEN: Hiện rõ, giãn ra
                            : "max-h-0 opacity-0 scale-y-95 -translate-y-2 invisible"   // CLOSED: Thu lại, mờ đi, đẩy lên trên
                    )}
                >

                    {/* 🔍 SEARCH INPUT */}
                    <div className="p-2 border-b border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 shrink-0 z-20">
                        <div className="relative">
                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                <Search className="h-4 w-4 text-gray-400" />
                            </div>
                            <input
                                ref={inputRef}
                                type="text"
                                className="block w-full rounded-lg border bg-transparent text-gray-800 border-gray-300 placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 text-sm py-2 pl-9 pr-3"
                                placeholder={searchPlaceholder}
                                value={searchQuery}
                                onChange={handleSearchChange}
                                onKeyDown={handleKeyDown}
                                onClick={(e) => e.stopPropagation()}
                                tabIndex={isOpen ? 0 : -1}
                            />
                        </div>
                    </div>

                    {/* 📜 LIST OPTIONS */}
                    <div ref={listRef} className="overflow-y-auto flex-1 custom-scrollbar">
                        {options.length > 0 ? (
                            options.map((option, index) => {
                                const isSelected = option.value === value;
                                const isHighlighted = index === highlightedIndex;

                                return (
                                    <div
                                        key={option.value}
                                        onClick={() => handleSelect(option.value)}
                                        onMouseEnter={() => setHighlightedIndex(index)}
                                        // 🖌️ [TAILWIND DOCS]: Option Item Style
                                        className={clsx(
                                            // [Layout]
                                            "relative cursor-default select-none py-2 pl-3 pr-9",

                                            // [✨ Interaction]
                                            "group transition-colors duration-75", // Hiệu ứng đổi màu nhanh (75ms)

                                            // [Conditional Highlight]
                                            (isHighlighted || isSelected)
                                                ? "bg-brand-50 dark:bg-brand-500/10" // Hover/Active: Nền xanh nhạt
                                                : "text-gray-900 dark:text-white/90"
                                        )}
                                    >
                                        <div className="flex items-center">
                                            {option.avatar ? (
                                                <img src={option.avatar} alt="" className="h-6 w-6 flex-shrink-0 rounded-full object-cover" />
                                            ) : (
                                                <span className="h-6 w-6 flex-shrink-0 rounded-full bg-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-500">
                                                    {option.label.charAt(0)}
                                                </span>
                                            )}
                                            <span className={`ml-3 block truncate ${isSelected ? "font-semibold text-brand-600 dark:text-brand-400" : "font-normal"}`}>
                                                <HighlightText text={option.label} highlight={searchQuery} />
                                            </span>
                                        </div>
                                        {/* Icon Check nếu đang chọn */}
                                        {isSelected && (
                                            <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-brand-600 dark:text-brand-400">
                                                <Check className="h-5 w-5" />
                                            </span>
                                        )}
                                    </div>
                                );
                            })
                        ) : (
                            <div className="py-4 text-center text-sm text-gray-500 dark:text-gray-400">
                                No options found.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AvatarSelect;