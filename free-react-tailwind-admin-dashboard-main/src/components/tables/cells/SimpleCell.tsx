// src/components/tables/cells/SimpleCell.tsx
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import React, { useRef } from "react";
import { useIsTruncated } from "../hook/use-is-truncated";

interface SimpleCellProps {
    children: React.ReactNode
    className?: string
    /** Class cho wrapper bao ngoài */
    wrapperClassName?: string
}

export function SimpleCell({ children, className, wrapperClassName }: SimpleCellProps) {
    const textRef = useRef<HTMLDivElement>(null);
    const isTruncated = useIsTruncated(textRef, children);

    if (children === null || children === undefined) {
        return <span className="text-muted-foreground">-</span>;
    }

    const underlineVariants = {
        initial: { scaleX: 0 },
        hover: { scaleX: 1 },
    };

    const Content = (
        <motion.div
            // [KHÔI PHỤC] Xóa px-4 py-3, xóa h-full. Chỉ giữ flex cơ bản.
            className={cn("w-full flex items-center", wrapperClassName)}
            initial="initial"
            whileHover="hover"
        >
            <div className="min-w-0 max-w-full">
                <div
                    ref={textRef}
                    className={cn(
                        "relative w-fit max-w-full truncate text-sm text-slate-700 dark:text-slate-200 cursor-default",
                        className
                    )}
                >
                    {children}

                    <motion.span
                        className="absolute left-0 bottom-0 h-[1.5px] bg-slate-900 dark:bg-slate-50 w-full origin-left"
                        variants={underlineVariants}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    />
                </div>
            </div>
        </motion.div>
    );

    if (!isTruncated) {
        return Content;
    }

    return (
        <TooltipProvider>
            <Tooltip delayDuration={300}>
                <TooltipTrigger asChild>
                    <div className="w-full overflow-hidden block">{Content}</div>
                </TooltipTrigger>
                <TooltipContent
                    className="z-[999] max-w-[300px] break-words bg-slate-900 text-white dark:bg-white dark:text-black border-none shadow-xl"
                    side="top"
                >
                    {children}
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
}