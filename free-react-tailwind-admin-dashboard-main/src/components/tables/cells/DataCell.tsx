import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import React, { useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { TABLE_THEME } from "../constants/table.theme";
import { useIsTruncated } from "../hook/use-is-truncated";

/**
 * ========================================================================
 * COMPONENT: DataCell (The Ultimate Cell)
 * ========================================================================
 * @description
 * Component cung cấp chức năng cho: String | Date | Number... trừ Component.
 * Tích hợp sẵn các tính năng UI/UX chuẩn E-Commerce:
 * 1. Auto Truncate & Tooltip (Tự động cắt & Hiện chú thích): 
 * - Tự động ... khi dài & hiện popup khi hover.
 * 2. Copy: Tùy chọn sao chép nội dung.
 * * 3. Keyword Highlight (Tô màu từ khóa): 
 * - Cho phép truyền vào danh sách từ khóa (ví dụ: "Nike", "Air Zoom").
 * - Tự động tìm các từ đó trong chuỗi văn bản và tô màu theo cấu hình.
 * 4. Visual: Hiệu ứng gạch chân khi hover dòng.
 */

// Định nghĩa kiểu dữ liệu (Props) đầu vào cho component
interface DataCellProps {
    /** Nội dung chính để hiển thị (Text hoặc Số) */
    value: string | number | null | undefined;

    /** * Nội dung thực tế để copy. 
     * Ví dụ: Hiển thị là "100.000 đ" nhưng copy chỉ muốn lấy số "100000" 
     */
    copyValue?: string;

    /** Cờ bật/tắt tính năng copy (Mặc định: false) */
    enableCopy?: boolean;

    /** Class CSS tùy chỉnh cho phần Text bên trong (chỉnh font, màu chữ...) */
    className?: string;

    /** Class CSS cho thẻ div bao ngoài cùng (chỉnh padding, border...) */
    wrapperClassName?: string;

    /** Mảng các từ khóa cần tô màu (VD: ["Nike", "Adidas"]) */
    highlightKeys?: string[];

    /** * Object map từ khóa với màu sắc.
     * VD: { "Nike": "text-blue-600", "Adidas": "text-black" } 
     */
    highlightColors?: Record<string, string>;

    level?: 'keyword' | 'regular' | 'sub';
}

export function DataCell({
    value,
    copyValue,
    enableCopy = false, // Mặc định tắt copy
    className,
    wrapperClassName,
    highlightKeys = [], // Mặc định không highlight
    highlightColors = {},
    level = 'regular' // Mặc định là nội dung thông thường
}: DataCellProps) {
    // State để quản lý trạng thái "Đã copy chưa?" (để đổi icon Copy -> Check và đổi màu nền)
    const [copied, setCopied] = useState(false);

    // Ref tham chiếu tới thẻ div chứa text để đo chiều rộng
    const textRef = useRef<HTMLDivElement>(null);

    // 1. XỬ LÝ DỮ LIỆU ĐẦU VÀO
    // Nếu value null/undefined thì hiện dấu gạch ngang "-", ngược lại chuyển về string
    const displayValue = (value === null || value === undefined) ? "-" : String(value);

    // Xác định nội dung sẽ được copy vào clipboard (ưu tiên copyValue nếu có)
    const textToCopy = copyValue ? String(copyValue) : displayValue;

    // 2. LOGIC KIỂM TRA TRUNCATE
    // Custom hook trả về true nếu text dài quá chiều rộng của cha (bị thêm dấu ...)
    const isTruncated = useIsTruncated(textRef, displayValue);

    // 3. HÀM XỬ LÝ SỰ KIỆN COPY
    const onCopy = (e: React.MouseEvent) => {
        if (!enableCopy) return; // Nếu không bật copy thì thoát

        // Quan trọng: Ngăn sự kiện nổi bọt (Bubbling).
        // Để khi click copy, nó KHÔNG kích hoạt sự kiện onClick của dòng (ví dụ: mở chi tiết row hoặc checbox)
        e.stopPropagation();

        // API trình duyệt để ghi vào clipboard
        navigator.clipboard.writeText(textToCopy);

        // Cập nhật state để kích hoạt hiệu ứng Visual
        setCopied(true);

        // [CẬP NHẬT] Toast hiển thị đầy đủ thông tin hơn
        // Cắt bớt nếu nội dung quá dài để toast không bị vỡ
        const previewText = textToCopy.length > 20 ? textToCopy.substring(0, 20) + "..." : textToCopy;
        toast.success(`Đã sao chép: "${previewText}"`);

        // Sau 2 giây, trả lại trạng thái cũ (icon Copy và màu nền cũ)
        setTimeout(() => setCopied(false), 2000);
    };

    // 4. LOGIC HIGHLIGHT TỪ KHÓA (Tách chuỗi và tô màu)
    const renderContent = () => {
        // Nếu không có từ khóa nào cần highlight -> Trả về text gốc
        if (!highlightKeys.length) return displayValue;

        // Tạo Regex để tìm kiếm. 
        // highlightKeys.join("|") tạo ra chuỗi dạng "Nike|Adidas"
        // 'gi': g = global (tìm hết), i = case-insensitive (không phân biệt hoa thường)
        // Dấu ngoặc () để giữ lại từ khóa trong mảng kết quả sau khi split
        const regex = new RegExp(`(${highlightKeys.join("|")})`, "gi");

        // Tách chuỗi gốc thành mảng. VD: "Giày Nike đẹp" -> ["Giày ", "Nike", " đẹp"]
        const parts = displayValue.split(regex);

        // Duyệt qua từng phần để render
        return parts.map((part, i) => {
            const lowerPart = part.toLowerCase();

            // Kiểm tra xem phần này có phải là từ khóa cần highlight không
            const matchedKey = highlightKeys.find(k => k.toLowerCase() === lowerPart);

            if (matchedKey) {
                // Lấy class màu từ map highlightColors
                // Ưu tiên màu của key gốc, nếu không có thì fallback sang màu mặc định (amber-600)
                const colorClass = highlightColors[matchedKey] || highlightColors[part] || "text-amber-600 font-medium";
                return <span key={i} className={colorClass}>{part}</span>;
            }
            // Nếu không phải từ khóa -> Render text thường
            return part;
        });
    };

    // Config animation cho gạch chân (Framer Motion)
    const underlineVariants = {
        initial: { scaleX: 0 }, // Ban đầu độ rộng bằng 0
        hover: { scaleX: 1 },   // Khi hover độ rộng 100%
    };


    // --- CẤU TRÚC GIAO DIỆN CHÍNH (CONTENT) ---
    // Được tách ra biến riêng để tái sử dụng trong Tooltip

    // [LẤY STYLE TỪ THEME]

    // Map variant sang style trong theme
    const styleMap = {
        keyword: TABLE_THEME.level.keyword,
        regular: TABLE_THEME.level.regular,
        sub: TABLE_THEME.level.sub
    };

    const baseTextStyle = styleMap[level];

    const Content = (
        <motion.div
            className={cn(
                // 1. BASE LAYOUT
                "flex items-center gap-1.5 max-w-full group relative transition-colors duration-200",

                // 2. DEFAULT STYLE KHI BẬT COPY
                enableCopy && [
                    "cursor-pointer w-fit select-none",
                    "rounded px-1.5 py-0.5",

                    // [SỬA LỖI LAYOUT SHIFT TẠI ĐÂY]
                    "border", // <--- LUÔN LUÔN CÓ VIỀN 1PX (Cho cả 2 trạng thái)

                    // Logic MÀU SẮC (Chỉ đổi màu, không đổi độ dày nữa)
                    copied
                        ? "border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800"
                        : "border-slate-200 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 hover:border-blue-300 hover:bg-white dark:hover:bg-slate-700",
                ],

                // 3. USER OVERRIDE
                wrapperClassName
            )}
            onClick={enableCopy ? onCopy : undefined}
            initial="initial"
            whileHover="hover"
        >
            <div className="flex-1 min-w-0 overflow-hidden flex">
                <div
                    ref={textRef}
                    className={cn(
                        "relative max-w-full w-fit truncate",
                        // 1. [BASE STYLES TỪ THEME]: Tự động áp dụng 20px hoặc 22px
                        baseTextStyle,
                        // Nếu bật copy -> Tự động dùng font mono, chữ nhỏ, màu xám
                        enableCopy && "font-mono border border-transparent hover:border-slate-200 rounded px-1",
                        className
                    )}
                >
                    {renderContent()}

                    {/* Chỉ hiện gạch chân nếu KHÔNG phải chế độ Copy (Vì copy đã có viền badge rồi) */}
                    {!enableCopy && (
                        <motion.span
                            className={cn(
                                "absolute left-0 w-full origin-left",
                                // 1. Vị trí: bottom-0 (sát đáy)
                                "bottom-0",

                                // 2. Độ dày: Giữ nguyên 1px theo ý bạn
                                "h-[1px]",

                                // 3. Màu sắc: [SỬA TẠI ĐÂY]
                                // - Cũ: bg-slate-500/80 (hơi nhạt)
                                // - Mới: bg-slate-600 (Đậm hơn 1 tone) hoặc bg-slate-900/40 (Đen nhạt)
                                // Mình chọn bg-slate-600 để màu lên rõ nét nhưng vẫn mềm mại (smooth).
                                "bg-slate-600 dark:bg-slate-400"
                            )}
                            variants={underlineVariants}
                            // 4. Animation: Giữ nguyên độ mượt
                            transition={{ duration: 0.2, ease: "easeOut" }}
                        />
                    )}
                </div>
            </div>

            {enableCopy && (
                <button
                    className={cn(
                        "shrink-0 opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100 rounded-md",
                        // Điều chỉnh padding nút copy nhỏ lại chút cho vừa badge
                        copied ? "text-green-600 opacity-100" : "text-slate-400"
                    )}
                >
                    {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                </button>
            )}
        </motion.div>
    );

    // 5. LOGIC HIỂN THỊ TOOLTIP
    // Nếu text bị cắt (isTruncated = true) -> Bọc Content bên trong Tooltip
    if (isTruncated) {
        return (
            <TooltipProvider>
                <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                        {/* block w-full overflow-hidden để trigger hoạt động đúng */}
                        <div className="w-full overflow-hidden block">{Content}</div>
                    </TooltipTrigger>

                    {/* Nội dung popup tooltip */}
                    <TooltipContent
                        className="z-[999] max-w-[300px] break-words bg-slate-900 text-white border-none shadow-xl"
                        side="top"
                    >
                        {/* Hiển thị giá trị đầy đủ trong tooltip */}
                        {displayValue}
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        );
    }

    // Nếu không bị cắt -> Trả về Content bình thường (không có Tooltip cho nhẹ DOM)
    return Content;
}