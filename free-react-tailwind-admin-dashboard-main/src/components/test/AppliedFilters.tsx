import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
// 1. Import Chip chuẩn từ Design System
import Chip from "@/components/test/chip"; //


/**
 * =================================================================================================
 * 🧩 FILE: APPLIED FILTERS (MOLECULE COMPONENT)
 * =================================================================================================
 * * 🎯 MỤC ĐÍCH (GOAL):
 * - Hiển thị danh sách các bộ lọc (filters) đang được áp dụng cho người dùng thấy.
 * - Quản lý trải nghiệm UX: Tự động thu gọn nếu danh sách quá dài (+N khác).
 * - Thay thế cách làm cũ (hardcode div/css) bằng cách tái sử dụng `Chip` component chuẩn.
 * * * ⚙️ CƠ CHẾ HOẠT ĐỘNG (MECHANISM):
 * - Mounting: Nhận mảng `filters` từ Parent. Tính toán xem nên hiện bao nhiêu item dựa trên `maxVisible`.
 * - Updating: 
 * + Khi user bấm "+N khác": State nội bộ `isExpanded` đổi -> Re-render để hiện hết list.
 * + Khi user bấm "X" trên Chip: Gọi `onRemove(id)` -> Parent update state -> Parent Render -> Component này nhận `filters` mới -> Re-render.
 * - Syncing: Component này hoàn toàn phụ thuộc vào props `filters`. Nó không tự quản lý dữ liệu lọc.
 * * * ⚠️ LƯU Ý QUAN TRỌNG VỀ RENDER (RENDER TRIGGERS):
 * 1. Nguyên nhân khiến Component này Re-render:
 * - 🔄 State nội bộ (Internal State): Biến `isExpanded` thay đổi (True/False) khi toggle nút xem thêm.
 * - 🔄 Props thay đổi: 
 * + Quan trọng nhất là prop `filters`. Nếu Parent tạo ra mảng mới mỗi lần render (VD: `filters={data.filter(...)}`), component này sẽ render lại liên tục.
 * + Prop `maxVisible` thay đổi (ít gặp).
 * * 2. Nguyên nhân khiến Parent Component Re-render:
 * - Component này gọi `onRemove(id)` hoặc `onClearAll()`.
 * - Hành động này làm thay đổi State Filter ở Parent (VD: `setFilterParams(...)`).
 * - -> Parent Re-render để fetch lại dữ liệu mới.
 * * * 🚫 LỖI THƯỜNG GẶP (COMMON PITFALLS):
 * - Lỗi 1: Parent truyền `filters` là kết quả của một phép toán inline (VD: `.filter()`) mà không dùng `useMemo`.
 * -> Gây re-render thừa cho AppliedFilters.
 * - Lỗi 2: Quên cấu hình `AnimatePresence` khiến animation lúc xóa bị giật.
 * * * 📝 HƯỚNG DẪN SỬ DỤNG (USAGE):
 * @example
 * <AppliedFilters 
 * filters={[{ id: '1', label: 'Color', value: 'Red' }]} 
 * onRemove={(id) => handleRemove(id)}
 * onClearAll={resetFilters}
 * maxVisible={3}
 * />
 * =================================================================================================
 */

export interface ActiveFilterItem {
    id: string;
    label: string;
    value: string;
}

interface ActiveFiltersProps {
    filters: ActiveFilterItem[];
    onRemove?: (id: string) => void;
    onClearAll?: () => void;
    maxVisible?: number;
    className?: string;
}

// ⚡ [PERFORMANCE & MAGIC]: Tạo Motion Component từ Chip
// Tại sao? Vì `Chip` là custom component, muốn dùng animation của Framer Motion 
// thì phải wrap nó bằng `motion()`. Yêu cầu `Chip` phải có `forwardRef`.
const MotionChip = motion(Chip);

const AppliedFilters: React.FC<ActiveFiltersProps> = ({
    // 📥 PROPS DESTRUCTURING:

    filters,      // 📋 Mảng dữ liệu filter. Thay đổi reference -> Re-render toàn bộ list.

    onRemove,     // 📞 Callback khi xóa 1 item. Parent nên dùng useCallback.

    onClearAll,   // 📞 Callback xóa tất cả. Parent nên dùng useCallback.

    maxVisible = 3, // 🔢 Số lượng hiển thị tối đa trước khi gộp nhóm.

    className = "", // 🖌️ Class tùy chỉnh container.
}) => {
    // 🔄 [INTERNAL STATE]: Quản lý việc đóng/mở danh sách (Show more/less)
    const [isExpanded, setIsExpanded] = useState(false);

    // 🛡️ [GUARD CLAUSE]: Nếu không có filter nào thì không render gì cả (tránh rác DOM)
    if (filters.length === 0) return null;

    // [LOGIC]: Tính toán danh sách hiển thị
    const visibleFilters = isExpanded ? filters : filters.slice(0, maxVisible);
    const hiddenCount = filters.length - maxVisible;
    const showExpandButton = !isExpanded && hiddenCount > 0;
    const showCollapseButton = isExpanded && filters.length > maxVisible;

    return (
        <div
            // 🖌️ [TAILWIND DOCS]: Main Container
            className={clsx(
                "flex flex-wrap items-center gap-2", // [Layout] Flex tự xuống dòng, khoảng cách 8px
                className
            )}
        >
            <span className="text-sm text-gray-500 dark:text-gray-400 mr-2 font-medium">
                Đang áp dụng:
            </span>

            {/* ⚡ [ANIMATION]: Quản lý việc mount/unmount của các item con */}
            <AnimatePresence mode="popLayout">
                {visibleFilters.map((filter) => (
                    <MotionChip
                        key={filter.id}
                        // 1. Props của Framer Motion
                        layout // ⚡ Tự động animate khi layout thay đổi (VD: khi 1 item bị xóa, các item sau trượt lên)
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}

                        // 2. Props của Chip Component
                        variant="brand-outlined"

                        // 🖌️ [TAILWIND DOCS]: Override Chip Style
                        className={clsx(
                            "bg-white dark:bg-gray-800", // [Background]
                            "!py-1"                      // [Spacing] Override padding dọc nhỏ hơn chút
                        )}

                        // 3. Logic Xóa (Kế thừa từ Chip)
                        removable={!!onRemove}
                        onRemove={() => onRemove?.(filter.id)}
                    >
                        {/* Nội dung bên trong Chip */}
                        <span className="text-gray-500 font-normal dark:text-gray-400 mr-1">
                            {filter.label}:
                        </span>
                        <span className="text-gray-900 font-semibold dark:text-gray-100">
                            {filter.value}
                        </span>
                    </MotionChip>
                ))}
            </AnimatePresence>

            {/* Nút +N khác (Dùng Chip loại Action cho đồng bộ UI) */}
            {showExpandButton && (
                <Chip
                    variant="gray"
                    type="action"
                    onClick={() => setIsExpanded(true)}
                    // 🖌️ [TAILWIND DOCS]: Expand Button Style
                    className={clsx(
                        "border-dashed",                 // [Border] Viền nét đứt
                        "bg-gray-50 hover:bg-gray-100",  // [Color & Interaction]
                        "text-xs py-1"                   // [Typography & Spacing]
                    )}
                >
                    +{hiddenCount} khác
                </Chip>
            )}

            {/* Nút Thu gọn (Text Link đơn giản) */}
            {showCollapseButton && (
                <button
                    onClick={() => setIsExpanded(false)}
                    // 🖌️ [TAILWIND DOCS]: Collapse Button Style
                    className={clsx(
                        "text-xs font-medium",           // [Typography]
                        "text-gray-500 hover:text-brand-600 hover:underline", // [Color & Interaction]
                        "px-2 transition-colors",        // [Spacing & Effect]
                        "dark:text-gray-400 dark:hover:text-brand-400" // [Dark Mode]
                    )}
                >
                    Thu gọn
                </button>
            )}

            {/* Nút Xóa tất cả */}
            {onClearAll && filters.length > 0 && (
                <button
                    onClick={onClearAll}
                    // 🖌️ [TAILWIND DOCS]: Clear All Button Style
                    className={clsx(
                        "text-xs font-medium ml-2",      // [Typography & Layout]
                        "text-gray-500 hover:text-error-600 hover:underline", // [Color & Interaction]
                        "transition-colors",             // [Effect]
                        "dark:text-gray-400 dark:hover:text-error-400" // [Dark Mode]
                    )}
                >
                    Xóa tất cả
                </button>
            )}
        </div>
    );
};

export default AppliedFilters;