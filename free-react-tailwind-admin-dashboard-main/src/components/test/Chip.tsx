import clsx from "clsx";
import { Check, X } from "lucide-react";
import React, { useRef, useState } from "react";

/**
 * =================================================================================================
 * 🧩 FILE: CHIPS UI COMPONENT SYSTEM (v2.4 - Ultimate Documentation)
 * =================================================================================================
 * * 🎯 MỤC ĐÍCH (GOAL):
 * - Cung cấp thành phần giao diện "Chip" đa năng: Label (Hiển thị), Filter (Bộ lọc), Action (Nút bấm).
 * - Cung cấp "ChipInput" (Tags Input) thay thế input text truyền thống.
 * - Chuẩn hóa giao diện (UI) và trải nghiệm người dùng (UX) đồng bộ với InputField và Filter Design.
 * * * ⚙️ CƠ CHẾ HOẠT ĐỘNG (MECHANISM):
 * - State Model: 
 * + `Chip`: Controlled Component (Hoàn toàn phụ thuộc vào props từ cha, không có state nội bộ).
 * + `ChipInput`: Hybrid (Có state nội bộ `inputValue` để xử lý việc gõ phím, nhưng danh sách `chips` là props từ cha).
 * - Mounting: 
 * + ChipInput khởi tạo `inputValue` rỗng.
 * - Updating: 
 * + Khi gõ phím: `inputValue` update -> ChipInput re-render (để hiện ký tự vừa gõ).
 * + Khi nhấn Enter: Validate -> Gọi `onChange` (đẩy data lên cha) -> Reset `inputValue`.
 * - Syncing: Giao diện danh sách chip luôn đồng bộ tuyệt đối với mảng `chips` được truyền từ cha.
 
* * * ⚠️ LƯU Ý QUAN TRỌNG VỀ RENDER (RENDER TRIGGERS):
 * 1. Nguyên nhân khiến Component này Re-render:
 * - 🔄 State nội bộ (Internal State): Biến `inputValue` trong `ChipInput` thay đổi mỗi khi người dùng gõ 1 ký tự.
 * - 🔄 Props thay đổi: 
 * + Với `Chip`: Khi props `selected` (true/false) hoặc `variant` thay đổi.
 * + Với `ChipInput`: Khi prop `chips` (mảng dữ liệu) thay đổi độ dài hoặc nội dung.
 * - ⚠️ Func Props (Callback): RẤT QUAN TRỌNG! Nếu Parent truyền `onRemove={() => ...}` (inline arrow function), 
 * Javascript sẽ tạo ra một function mới mỗi lần Parent render -> Chip con sẽ bị Re-render thừa thãi.
 * => Khắc phục: Dùng `useCallback` ở Parent hoặc tách hàm ra ngoài.
 * * 2. Nguyên nhân khiến Parent Component Re-render:
 * - Component này kích hoạt sự kiện `onChange` (khi thêm/xóa tag ở ChipInput).
 * - Component này kích hoạt sự kiện `onSelect` (khi click vào Chip Filter).
 * -> Các sự kiện này làm thay đổi State của Parent (VD: `setTags`, `setFilter`) -> Parent Re-render -> Kéo theo Chip Re-render.
 * * * 🚫 LỖI THƯỜNG GẶP (COMMON PITFALLS):
 * - Lỗi 1: Quên `e.stopPropagation()` trong hàm `onRemove` (Đã được fix trong code dưới).
 * - Lỗi 2: Sử dụng `ChipInput` mà không truyền mảng `chips` (gây crash).
 * - Lỗi 3: Truyền sai `variant` (sẽ fallback về gray, nhưng gây khó hiểu về mặt UI).
 * * * 📝 HƯỚNG DẪN SỬ DỤNG (USAGE):
 * @example
 * // 1. Chip hiển thị
 * <Chip variant="success-soft">Active</Chip>
 * * @example
 * // 2. Chip bộ lọc (Controlled)
 * <Chip type="filter" selected={status === 'active'} onSelect={handleSelect}>Active</Chip>
 * * @example
 * // 3. Chip Input
 * <ChipInput chips={tags} onChange={setTags} placeholder="Add tag..." />
 * =================================================================================================
 */

// ----------------------------------------------------------------------
// ⚡ STATIC STYLES (TỐI ƯU HIỆU NĂNG)
// ----------------------------------------------------------------------

const VARIANT_CLASSES = {
    // 🎨 SOLID (Màu đặc): Dùng cho trạng thái quan trọng hoặc Selected
    "brand-filled": clsx(
        "bg-brand-500 text-white",                    // [Color] Nền xanh thương hiệu, Chữ trắng
        "hover:bg-brand-600",                         // [Interaction] Hover đậm hơn
        "dark:bg-brand-500 dark:hover:bg-brand-600",  // [Dark Mode]
        "border-transparent"                          // [Border] Không viền
    ),
    "success-filled": "bg-green-500 text-white hover:bg-green-600 border-transparent",
    "error-filled": "bg-red-500 text-white hover:bg-red-600 border-transparent",
    "warning-filled": "bg-yellow-500 text-white hover:bg-yellow-600 border-transparent",

    // 🎨 SOFT (Màu nhạt): Dùng phổ biến nhất (Status, Tag)
    "brand-soft": clsx(
        "bg-brand-50 text-brand-700",                 // [Color] Nền xanh rất nhạt, chữ đậm
        "border-brand-100",                           // [Border] Viền nhạt cùng tông
        "hover:bg-brand-100",                         // [Interaction] Hover nền đậm hơn chút
        "dark:bg-brand-500/20 dark:text-brand-300 dark:border-brand-500/30 dark:hover:bg-brand-500/30"
    ),
    "success-soft": "bg-green-50 text-green-700 border-green-100 hover:bg-green-100 dark:bg-green-500/20 dark:text-green-300 dark:border-green-500/30 dark:hover:bg-green-500/30",
    "error-soft": "bg-red-50 text-red-700 border-red-100 hover:bg-red-100 dark:bg-red-500/20 dark:text-red-300 dark:border-red-500/30 dark:hover:bg-red-500/30",
    "warning-soft": "bg-yellow-50 text-yellow-700 border-yellow-100 hover:bg-yellow-100 dark:bg-yellow-500/20 dark:text-yellow-300 dark:border-yellow-500/30 dark:hover:bg-yellow-500/30",

    // 🎨 OUTLINED (Viền): Dùng cho trạng thái phụ
    "brand-outlined": "bg-white border-brand-300 text-brand-700 hover:bg-brand-50 dark:bg-transparent dark:border-brand-400 dark:text-brand-300",
    "success-outlined": "bg-white border-green-300 text-green-700 hover:bg-green-50 dark:bg-transparent",
    "error-outlined": "bg-white border-red-300 text-red-700 hover:bg-red-50 dark:bg-transparent",
    "warning-outlined": "bg-white border-yellow-300 text-yellow-700 hover:bg-yellow-50 dark:bg-transparent",

    // 🎨 NEUTRAL (Mặc định): Dùng cho Filter chưa chọn
    gray: clsx(
        "bg-gray-100 text-gray-700 border-gray-200", // [Color] Xám nhạt
        "hover:bg-gray-200",                          // [Interaction] Hover nền
        "hover:border-brand-400",                     // [Interaction] 🌟 Hover viền xanh (Giống InputField)
        "dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-700",
        "transition-colors"                           // [Effect] Mượt mà
    ),
} as const;

const SIZE_CLASSES = {
    // 2. Cách mới (Set chiều cao cứng -> Chuẩn pixel)
    // h-6 = 24px, h-8 = 32px, h-10 = 40px
    sm: "h-6 text-xs px-2",      // Cao 24px
    md: "h-8 text-sm px-3",      // Cao 32px (Chuẩn)
    lg: "h-10 text-base px-4",   // Cao 40px
} as const;

export type ChipVariant = keyof typeof VARIANT_CLASSES;
export type ChipSize = keyof typeof SIZE_CLASSES;
export type ChipType = "default" | "filter" | "choice" | "action";

export interface ChipProps extends React.HTMLAttributes<HTMLElement> {
    variant?: ChipVariant;
    size?: ChipSize;
    type?: ChipType;
    selected?: boolean;
    disabled?: boolean;
    leadingIcon?: React.ReactNode;
    trailingIcon?: React.ReactNode;
    removable?: boolean;
    onRemove?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    onSelect?: (newSelectedState: boolean) => void;
    avatar?: React.ReactNode;
}

/**
 * ============================================================================
 * 🧩 COMPONENT: CHIP
 * ============================================================================
 */
export const Chip = React.forwardRef<HTMLElement, ChipProps>(
    (
        {
            // 📥 PROPS DESTRUCTURING (GIẢI THÍCH CHI TIẾT):

            variant = "gray", // 🎨 Style chủ đạo (Mặc định xám). Thay đổi prop này -> Gây Re-render.

            size = "md",      // 📏 Kích thước (sm/md/lg). 

            type = "default", // ⚙️ Hành vi (default: nhãn, filter: toggle, action: nút). Quyết định render thẻ <div> hay <button>.

            selected = false, // ✅ Trạng thái chọn. (True: Màu Xanh Brand, False: Màu Variant). Thay đổi -> Re-render.

            disabled = false, // 🚫 Vô hiệu hóa. Thêm opacity và chặn click.

            className,        // 🖌️ Class custom thêm từ ngoài.

            children,         // 📝 Nội dung text bên trong.

            leadingIcon,      // ⬅️ Icon trái.

            trailingIcon,     // ➡️ Icon phải.

            avatar,           // 👤 Ảnh đại diện.

            removable,        // ❌ Có hiện nút X xóa không?

            onRemove,         // 📞 Callback khi bấm nút X. ⚠️ Lưu ý: Nên dùng useCallback ở Parent.

            onSelect,         // 📞 Callback khi bấm vào Chip (loại filter/choice).

            onClick,          // 📞 Callback click thường.

            ...props          // 📦 Các props còn lại (style, id, data-attributes...).
        },
        ref
    ) => {
        // 🛡️ [LOGIC] Polymorphic Rendering:
        // Nếu component có thể tương tác (click/select/action) -> Render <button> để hỗ trợ A11y (phím Tab/Enter).
        // Nếu chỉ để hiển thị -> Render <div>.
        const isInteractive = !!onClick || !!onSelect || type !== "default";
        const Component = isInteractive ? "button" : "div";

        const handleClick = (e: React.MouseEvent<HTMLElement>) => {
            if (disabled) {
                e.preventDefault();
                return;
            }
            // [LOGIC] Tự động tính toán trạng thái đảo ngược cho Filter
            if (onSelect && (type === "filter" || type === "choice")) {
                onSelect(!selected);
            }
            onClick?.(e as any);
        };

        const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
            // 🛡️ [CRITICAL] Stop Propagation: 
            // Chặn sự kiện click lan ra cha. Nếu không, khi bấm X (xóa) sẽ kích hoạt luôn onSelect (chọn) -> Bug logic.
            e.stopPropagation();
            onRemove?.(e);
        };

        // 🖌️ [TAILWIND DOCS]: Base Classes (Cấu trúc cốt lõi)
        const baseClasses = clsx(
            // [Layout & Spacing]
            "inline-flex items-center justify-center", // Flex dòng, căn giữa nội dung
            "gap-1.5",                                 // Khoảng cách giữa icon và text (6px)
            "box-border",                              // Tính kích thước bao gồm cả border

            // [Shape & Borders]
            "rounded-full",                            // Bo tròn 2 đầu (Capsule shape)
            "border",                                  // Viền mặc định 1px

            // [Typography]
            "font-medium",                             // Độ đậm chữ vừa phải (500)
            "whitespace-nowrap",                       // Không xuống dòng
            "select-none",                             // Không cho bôi đen text

            // [Interaction & Effects]
            "transition-all duration-200",             // Chuyển động mượt trong 0.2s
        );

        // 🖌️ [TAILWIND DOCS]: Selected State Style (Ghi đè)
        // Sử dụng `!` (Important) để đảm bảo trạng thái Active luôn chiến thắng style mặc định.
        const selectedStyle = selected
            ? clsx(
                // [Colors - Override]
                "!bg-brand-50",          // Nền: Xanh rất nhạt
                "!text-brand-600",       // Chữ: Xanh đậm thương hiệu
                "!border-brand-200",     // Viền: Xanh nhạt
                "hover:!bg-brand-50",    // Hover: Giữ nguyên nền (không bị đổi về xám)

                // [Dark Mode Override]
                "dark:!bg-brand-500/20",
                "dark:!text-brand-300",
                "dark:!border-brand-500/30"
            )
            : "";

        const disabledStyle = disabled
            ? "opacity-50 cursor-not-allowed pointer-events-none grayscale" // Mờ đi, cấm click, đen trắng
            : "cursor-pointer active:scale-95"; // Con trỏ tay, hiệu ứng nhún nhẹ

        return (
            <Component
                ref={ref}
                type={isInteractive ? "button" : undefined}
                className={clsx(
                    baseClasses,
                    // Fallback variant nếu truyền sai
                    VARIANT_CLASSES[variant as keyof typeof VARIANT_CLASSES] || VARIANT_CLASSES.gray,
                    SIZE_CLASSES[size],
                    isInteractive ? disabledStyle : "cursor-default",
                    selectedStyle, // Selected style nằm cuối để ghi đè
                    className
                )}
                onClick={isInteractive ? handleClick : undefined}
                disabled={disabled}
                // ♿ [A11Y]: Hỗ trợ trình đọc màn hình
                aria-pressed={type === "filter" ? selected : undefined}
                aria-checked={type === "choice" ? selected : undefined}
                role={type === "choice" ? "checkbox" : isInteractive ? "button" : undefined}
                {...props}
            >
                {/* 1. Avatar */}
                {avatar && <span className="-ml-1 flex shrink-0">{avatar}</span>}

                {/* 2. Leading Icon / Checkmark */}
                {/* [UX]: Tự động hiện dấu Check nếu selected và là loại choice/filter */}
                {leadingIcon ? (
                    <span className="shrink-0 flex items-center">{leadingIcon}</span>
                ) : (selected && (type === "choice" || type === "filter")) ? (
                    <Check size={14} className="shrink-0" strokeWidth={3} />
                ) : null}

                {/* 3. Main Label */}
                <span className="truncate">{children}</span>

                {/* 4. Trailing Icon */}
                {trailingIcon && <span className="shrink-0 flex items-center">{trailingIcon}</span>}

                {/* 5. Remove Button */}
                {removable && (
                    <span
                        role="button"
                        tabIndex={0}
                        onClick={(e: any) => handleRemove(e)}
                        // 🖌️ [TAILWIND DOCS]: Remove Button
                        className={clsx(
                            // [Layout]
                            "ml-0.5 -mr-1 p-0.5", // Margin trái nhỏ, Margin phải âm, Padding nhỏ

                            // [Shape]
                            "rounded-full",       // Hình tròn

                            // [Interaction]
                            "hover:bg-black/10 dark:hover:bg-white/20", // Hover: Nền tối mờ
                            "transition-colors",
                            "focus:outline-none focus:ring-2 focus:ring-brand-500" // Focus: Vòng xanh
                        )}
                    >
                        <X size={14} />
                    </span>
                )}
            </Component>
        );
    }
);

Chip.displayName = "Chip";

// ----------------------------------------------------------------------
// 🧩 COMPONENT: CHIP INPUT (Input nhập liệu dạng thẻ)
// ----------------------------------------------------------------------

export interface ChipInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange"> {
    chips: string[];
    onChange: (chips: string[]) => void;
    label?: string;
    chipVariant?: ChipVariant;
    placeholder?: string;
    addKeys?: string[];
    allowDuplicates?: boolean;
    error?: string;
    containerClassName?: string;
}

export const ChipInput = React.forwardRef<HTMLInputElement, ChipInputProps>(
    (
        {
            // 📥 PROPS DESTRUCTURING:

            chips,            // 📋 Mảng dữ liệu tags hiện tại (từ Parent). Thay đổi -> Re-render.

            onChange,         // 📞 Callback cập nhật tags (Parent cần xử lý state).

            label,            // 🏷️ Nhãn input.

            placeholder = "Type & Enter...", // 📝 Placeholder khi chưa nhập.

            chipVariant = "brand-soft",      // 🎨 Style của các chip con.

            addKeys = ["Enter", ","],        // ⌨️ Phím tắt để thêm tag.

            allowDuplicates = false,         // 👯 Cho phép trùng lặp không?

            error,            // ⚠️ Thông báo lỗi (string).

            containerClassName, // 🖌️ Class custom cho container ngoài.

            className,        // 🖌️ Class custom cho vùng input.

            disabled,         // 🚫 Vô hiệu hóa toàn bộ.

            ...props
        },
        ref
    ) => {
        // 🔄 [INTERNAL STATE]: Quản lý text đang gõ.
        // Biến này thay đổi liên tục -> gây Re-render ChipInput, nhưng KHÔNG render lại Parent.
        const [inputValue, setInputValue] = useState("");
        const inputRef = useRef<HTMLInputElement>(null);

        // ⚡ [LOGIC] Merge Refs: Kết hợp ref nội bộ và ref từ cha.
        const handleRef = (node: HTMLInputElement) => {
            inputRef.current = node;
            if (typeof ref === "function") ref(node);
            else if (ref) (ref as any).current = node;
        };

        const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
            // Case 1: Thêm Chip (Enter/Comma)
            if (addKeys.includes(e.key)) {
                e.preventDefault(); // Chặn hành vi submit form
                const trimmed = inputValue.trim();

                // 🛡️ Validation
                if (!trimmed) return;
                if (!allowDuplicates && chips.includes(trimmed)) return;

                // 🔄 Syncing: Gọi onChange để Parent cập nhật state `chips`.
                // Parent sẽ render lại -> truyền `chips` mới xuống -> ChipInput render lại list.
                onChange([...chips, trimmed]);
                setInputValue(""); // 🧹 Reset ô nhập
            }

            // Case 2: Xóa Chip cuối cùng (Backspace khi input rỗng)
            if (e.key === "Backspace" && inputValue === "" && chips.length > 0) {
                const newChips = [...chips];
                newChips.pop();
                onChange(newChips);
            }
        };

        const handleRemoveChip = (indexToRemove: number) => {
            onChange(chips.filter((_, index) => index !== indexToRemove));
        };

        return (
            <div className={clsx("w-full", containerClassName)}>
                {label && (
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        {label}
                    </label>
                )}

                <div
                    // 🖌️ [TAILWIND DOCS]: Input Container Style
                    className={clsx(
                        // [Layout]
                        "flex flex-wrap items-center gap-2", // Chip tự xuống dòng, cách nhau 8px
                        "px-3 py-2",                         // Padding trong

                        // [Shape]
                        "rounded-xl border",                 // Bo góc lớn (12px), có viền

                        // [Colors & Background]
                        "bg-white dark:bg-gray-800",         // Nền trắng/tối
                        "transition-all",                    // Hiệu ứng mượt

                        // [Conditional State]
                        error
                            ? "border-red-300 ring-red-200 focus-within:ring-4 focus-within:border-red-500" // Lỗi: Viền đỏ
                            : "border-gray-200 focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/20 dark:border-gray-700", // Thường: Viền xám -> Focus xanh

                        disabled && "bg-gray-50 opacity-60 cursor-not-allowed",
                        className
                    )}
                    onClick={() => inputRef.current?.focus()}
                >
                    {/* Render danh sách Chip */}
                    {chips.map((chip, index) => (
                        <Chip
                            key={`${chip}-${index}`}
                            variant={chipVariant}
                            size="sm"
                            removable={!disabled}
                            disabled={disabled}
                            onRemove={() => handleRemoveChip(index)}
                            className="max-w-[200px]" // 🛡️ CSS: Giới hạn chiều rộng
                        >
                            {chip}
                        </Chip>
                    ))}

                    {/* 📥 INPUT FIELD */}
                    <input
                        ref={handleRef}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={chips.length === 0 ? placeholder : ""}
                        disabled={disabled}
                        // 🖌️ [TAILWIND DOCS]: Actual Input
                        className={clsx(
                            "flex-1 min-w-[120px]",            // [Layout] Co giãn tối đa, tối thiểu 120px
                            "bg-transparent outline-none",     // [Visual] Trong suốt, bỏ viền default
                            "text-sm text-gray-900 dark:text-gray-100", // [Typography]
                            "placeholder:text-gray-400",
                            disabled && "cursor-not-allowed"
                        )}
                        {...props}
                    />
                </div>

                {/* ⚠️ ERROR MESSAGE */}
                {error && (
                    <p className="mt-1 text-xs text-red-500 font-medium flex items-center gap-1">
                        <span className="inline-block w-1 h-1 rounded-full bg-red-500" />
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

ChipInput.displayName = "ChipInput";

export default Chip;