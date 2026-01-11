// src/components/tables/cells/ProductInfoCell.tsx
import { DataCell } from "@/components/tables/cells/DataCell";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { Info } from "lucide-react";

interface ProductInfoProps {
    name: string;
    code: string;
    image?: string;
    sportTypeName: string;
    midSoleName: string;
    collarName: string;
    originName: string;
}

export function ProductInfoCell({
    name,
    code,
    image,
    sportTypeName,
    midSoleName,
    collarName,
    originName
}: ProductInfoProps) {

    const highlightColors: Record<string, string> = {};
    if (sportTypeName) highlightColors[sportTypeName] = "text-blue-600";
    if (midSoleName) highlightColors[midSoleName] = "text-amber-600";

    const highlightKeys = [sportTypeName, midSoleName].filter(Boolean);

    return (
        <div className="flex items-start gap-3 py-1">
            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-slate-100 mt-0.5">
                <img
                    src={image || "https://placehold.co/100x100?text=Shoe"}
                    alt="Product"
                    className="h-full w-full object-cover"
                    loading="lazy"
                />
            </div>

            <div className="flex flex-col gap-0.5 min-w-0">
                {/* TÊN SẢN PHẨM: Level Primary (14px) */}
                <DataCell
                    value={name}
                    level="keyword"
                    highlightKeys={highlightKeys}
                    highlightColors={highlightColors}
                />

                <div className="flex items-center gap-2">
                    {/* MÃ CODE: Level Secondary (12px) */}
                    <DataCell
                        value={code}
                        level="sub"
                        enableCopy={true}
                    />

                    <TooltipProvider>
                        <Tooltip delayDuration={200}>
                            <TooltipTrigger asChild>
                                <Info className="h-3.5 w-3.5 text-slate-400 hover:text-blue-600 cursor-default transition-colors" />
                            </TooltipTrigger>
                            <TooltipContent
                                side="right"
                                className="bg-slate-900 text-white border-none p-3 shadow-xl z-50"
                            >
                                <div className="space-y-1.5 text-[11px]">
                                    <p className="font-bold text-blue-200 border-b border-slate-700 pb-1 mb-1">
                                        Thông số kỹ thuật
                                    </p>
                                    <div className="grid grid-cols-[70px_1fr] gap-x-2 gap-y-1">
                                        <span className="text-slate-400">Kiểu dáng:</span>
                                        <span>{collarName || "-"}</span>

                                        <span className="text-slate-400">Đệm:</span>
                                        <span className="text-amber-400">{midSoleName || "-"}</span>

                                        <span className="text-slate-400">Xuất xứ:</span>
                                        <span>{originName || "-"}</span>
                                    </div>
                                </div>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </div>
            </div>
        </div>
    );
}