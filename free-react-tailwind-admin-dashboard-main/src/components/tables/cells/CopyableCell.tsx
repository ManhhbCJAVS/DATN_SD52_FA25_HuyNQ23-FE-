import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "react-hot-toast"; // Hoặc library toast bạn đang dùng
import { useIsTruncated } from "../hook/use-is-truncated";

/**
 * ========================================================================
 * COMPONENT: CopyableCell
 * ========================================================================
 * @description
 * Một cell hiển thị dữ liệu văn bản với các tính năng nâng cao:
 * 1. Truncate: Tự động cắt bớt văn bản nếu quá dài (thêm dấu ...).
 * 2. Tooltip: Hiển thị toàn bộ văn bản khi rê chuột vào (nếu bị cắt).
 * 3. Copy-to-clipboard: Click để sao chép vào bộ nhớ tạm.
 *
 * @param {string} value - Giá trị văn bản cần hiển thị và sao chép.
 * @param {string} className - Class tùy chỉnh thêm (thường dùng để chỉnh font, color).
 */

interface CopyableCellProps {
    value: string
    className?: string
    wrapperClassName?: string
}

export function CopyableCell({ value, className, wrapperClassName }: CopyableCellProps) {
    const [copied, setCopied] = useState(false);

    const textRef = useRef<HTMLDivElement>(null);
    const isTruncated = useIsTruncated(textRef, value);

    const onCopy = (e: React.MouseEvent) => {
        e.stopPropagation();
        navigator.clipboard.writeText(value);
        setCopied(true);
        toast.success("Đã sao chép!");
        setTimeout(() => setCopied(false), 2000);
    };

    const underlineVariants = {
        initial: { scaleX: 0 },
        hover: { scaleX: 1 },
    };

    const TextContent = (
        <motion.div
            // [KHÔI PHỤC] Xóa px-4 py-3, xóa h-full.
            className={cn("flex items-center gap-2 cursor-pointer w-full max-w-full group", wrapperClassName)}
            onClick={onCopy}
            initial="initial"
            whileHover="hover"
        >
            <div className="flex-1 min-w-0 overflow-hidden flex">
                <div
                    ref={textRef}
                    className={cn("relative max-w-full w-fit truncate text-sm", className)}
                >
                    {value}

                    <motion.span
                        className="absolute left-0 bottom-[1px] h-[1.5px] bg-slate-900 dark:bg-slate-50 w-full origin-left"
                        variants={underlineVariants}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    />
                </div>
            </div>

            <button
                className={cn(
                    "shrink-0 opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100 p-1.5 rounded-md hover:bg-muted/80",
                    copied ? "text-green-600 bg-green-50 opacity-100" : "text-slate-400"
                )}
            >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
        </motion.div>
    );

    if (isTruncated) {
        return (
            <TooltipProvider>
                <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                        <div className="w-full overflow-hidden">{TextContent}</div>
                    </TooltipTrigger>
                    <TooltipContent
                        className="z-[999] max-w-[300px] break-words bg-slate-900 text-white dark:bg-white dark:text-black border-none shadow-xl"
                    >
                        {value}
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        );
    }

    return TextContent;
}