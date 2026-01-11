// src/components/tables/cells/VariantsCell.tsx
import { DataCell } from "@/components/tables/cells/DataCell";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { Box, Layers } from "lucide-react";

interface VariantsCellProps {
    count: number;
}

export function VariantsCell({ count }: VariantsCellProps) {
    const hasVariants = count > 0;

    // Định nghĩa màu sắc Badge
    const badgeColors = hasVariants
        ? "bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-300"
        : "bg-slate-50 border-slate-200 text-slate-500 dark:bg-slate-800/50 dark:border-slate-700";

    return (
        <div className="flex flex-col items-start gap-1">
            {/* 1. TOOLTIP GIẢI THÍCH (Bọc bên ngoài) */}
            <TooltipProvider>
                <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                        {/* 2. KHUNG BADGE */}
                        <div
                            className={cn(
                                "flex items-center gap-1.5 px-2.5 py-1 rounded-md border transition-colors cursor-default select-none group", // Thêm group để hover effect hoạt động tốt hơn
                                badgeColors
                            )}
                        >
                            {/* Icon */}
                            {hasVariants ? (
                                <Layers className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
                            ) : (
                                <Box className="h-3.5 w-3.5 shrink-0" />
                            )}

                            {/* 3. DATACELL (Để đồng nhất font chữ & hành vi text) */}
                            <DataCell
                                value={count}
                                // Ghi đè class để text nhỏ gọn và đậm, phù hợp nằm trong Badge
                                className="text-[12px] font-bold leading-none tabular-nums"
                                // Tắt tính năng copy của DataCell ở đây (nếu không cần thiết copy số 12)
                                enableCopy={false}
                                // Ép wrapper về fit-content để không phá vỡ layout flex của badge
                                wrapperClassName="block w-fit min-w-0"
                            />
                        </div>
                    </TooltipTrigger>

                    {/* Nội dung giải thích ngữ nghĩa */}
                    <TooltipContent side="right" className="bg-slate-900 text-white text-xs border-none shadow-xl">
                        {hasVariants
                            ? `Sản phẩm có ${count} phiên bản (Size/Màu)`
                            : "Sản phẩm đơn thể (Không có biến thể)"}
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>

            {/* Label phụ bên dưới: Cũng dùng DataCell (Variant SUB) để đồng nhất style */}
            <DataCell
                value={hasVariants ? "Phiên bản" : "Mặc định"}
                level="sub"
            />
        </div>
    );
}