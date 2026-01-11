// src/components/tables/cells/BrandCell.tsx
import { DataCell } from "@/components/tables/cells/DataCell";
import { HelpCircle } from "lucide-react";

// Từ điển Logo (Giữ nguyên của bạn)
const BRAND_ICONS: Record<string, string> = {
    "Nike": "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg",
    "Adidas": "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg",
    // "Puma": "https://upload.wikimedia.org/wikipedia/en/thumb/4/49/Puma_AG.svg/1200px-Puma_AG.svg.png",
    "Jordan": "https://upload.wikimedia.org/wikipedia/en/3/37/Jumpman_logo.svg",
    // "New Balance": "https://upload.wikimedia.org/wikipedia/commons/e/ea/New_Balance_logo.svg",
    "Converse": "https://upload.wikimedia.org/wikipedia/commons/3/30/Converse_logo.svg",
    "Vans": "https://upload.wikimedia.org/wikipedia/commons/9/91/Vans-logo.svg",
};

export function BrandCell({ brandName }: { brandName: string }) {
    const normalizedBrand = Object.keys(BRAND_ICONS).find(
        key => key.toLowerCase() === brandName?.toLowerCase()
    );
    const logoUrl = normalizedBrand ? BRAND_ICONS[normalizedBrand] : null;

    return (
        <div className="flex items-center gap-2.5 min-w-0">
            <div className="h-8 w-8 flex items-center justify-center bg-white rounded-full border border-slate-100 shadow-sm p-1 shrink-0">
                {logoUrl ? (
                    <img
                        src={logoUrl}
                        alt={brandName}
                        className="h-full w-full object-contain opacity-80 hover:opacity-100 transition-opacity"
                    />
                ) : (
                    <HelpCircle className="h-4 w-4 text-slate-300" />
                )}
            </div>

            {/* TÊN THƯƠNG HIỆU: Level Primary (14px) */}
            <DataCell
                value={brandName || "N/A"}
                level="regular"
                wrapperClassName="flex-1 min-w-0"
            />
        </div>
    );
}