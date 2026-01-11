import clsx from "clsx";
import { Search } from 'lucide-react';
import type React from "react";
import type { FC } from "react";

import Input from "../form/input/InputField";

/**
 * =================================================================================================
 * 🧩 FILE: SEARCH INPUT COMPONENT (Wrapper)
 * =================================================================================================
 * * 🎯 MỤC ĐÍCH (GOAL):
 * - Wrapper chuyên dụng cho InputField, được cấu hình sẵn icon kính lúp.
 * - Giảm thiểu việc lặp lại code CSS (position relative, icon padding) khi dùng ô tìm kiếm.
 * * * ⚙️ CƠ CHẾ HOẠT ĐỘNG (MECHANISM):
 * - Component Stateless.
 * - Nhận `value` và `onChange` từ Parent và chuyển tiếp xuống `InputField` bên trong.
 * * * ✨ VISUAL EFFECTS & UX (HIỆU ỨNG & HÀNH VI):
 * - Icon Kính lúp:
 * + Luôn nằm cố định bên trái (Absolute positioning).
 * + Click-through: Người dùng click vào icon kính lúp thì vẫn focus vào ô input (nhờ `pointer-events-none`).
 * - Input Text:
 * + Có padding trái lớn (pl-10) để chữ không đè lên icon.
 * * * ⚠️ LƯU Ý QUAN TRỌNG VỀ RENDER (RENDER TRIGGERS):
 * 1. Nguyên nhân khiến Component này Re-render:
 * - 🔄 Props `value` thay đổi: Khi người dùng gõ từng ký tự.
 * 2. Nguyên nhân khiến Parent Component Re-render:
 * - Sự kiện `onChange`: Parent cập nhật state `keyword`.
 * * * 🚫 LỖI THƯỜNG GẶP (COMMON PITFALLS):
 * - Lỗi: Parent gọi API trực tiếp trong hàm `onChange` -> Spam request.
 * -> Giải pháp: Nên dùng `useDebounce` ở Parent cho giá trị `value`.
 * * * 📝 HƯỚNG DẪN SỬ DỤNG (USAGE):
 * @example
 * <SearchInput 
 * value={searchTerm} 
 * onChange={(e) => setSearchTerm(e.target.value)} 
 * placeholder="Tìm sản phẩm..." 
 * />
 * =================================================================================================
 */

interface SearchInputProps {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    className?: string;
}

const SearchInput: FC<SearchInputProps> = ({
    // 📥 PROPS DESTRUCTURING:
    value,          // 💎 Giá trị ô input (Controlled).
    onChange,       // 📞 Callback khi nhập liệu.
    placeholder = "Tìm kiếm...", // 📝 Placeholder mặc định.
    className = "", // 🖌️ Class container tùy chỉnh.
}) => {
    return (
        // 1. Container Relative: Làm điểm neo cho Icon Absolute
        <div className={`relative ${className}`}>

            {/* 2. Icon Kính lúp */}
            <span
                // 🖌️ [TAILWIND DOCS]: Icon Styling
                className={clsx(
                    // [✨ Interaction]
                    "pointer-events-none", // Click xuyên qua icon, focus thẳng vào input

                    // [Position]
                    "absolute left-3 top-1/2 -translate-y-1/2", // Căn giữa dọc, cách lề trái 12px

                    // [Colors]
                    "text-gray-500 dark:text-gray-400"
                )}
            >
                <Search className="size-5" />
            </span>

            {/* 3. InputField Gốc */}
            <Input
                type="text"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                // 🛡️ [CRITICAL]: Thêm padding-left (pl-10 = 40px) 
                // để nội dung chữ không bị icon kính lúp che mất.
                className="pl-10"
            />
        </div>
    );
};

export default SearchInput;