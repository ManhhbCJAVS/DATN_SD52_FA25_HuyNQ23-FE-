// src/components/tables/cells/MaterialCell.tsx
import { DataCell } from "@/components/tables/cells/DataCell";
import { TABLE_THEME } from "@/components/tables/constants/table.theme";
import { cn } from "@/lib/utils";

export function MaterialCell({ materialName }: { materialName: string }) {
    const parts = materialName?.split('|') || [materialName, "N/A"];
    const upper = parts[0]?.trim();
    const sole = parts[1]?.trim() || "Tiêu chuẩn";

    return (
        <div className="flex flex-col gap-1 w-full">
            {/* Dòng 1: Thân giày */}
            <div className="flex items-center gap-2 min-w-0">
                <span className={cn(TABLE_THEME.level.sub, "w-[35px] shrink-0")}>Thân:</span>

                <DataCell
                    value={upper}
                    level="regular"
                    wrapperClassName="flex-1 min-w-0"
                />
            </div>

            {/* Dòng 2: Đế giày */}
            <div className="flex items-center gap-2 min-w-0">
                <span className={cn(TABLE_THEME.level.sub, "w-[35px] shrink-0 select-none")}>
                    Đế:
                </span>

                <DataCell
                    value={sole}
                    level="regular"
                    wrapperClassName="flex-1 min-w-0"
                />
            </div>
        </div>
    );
}