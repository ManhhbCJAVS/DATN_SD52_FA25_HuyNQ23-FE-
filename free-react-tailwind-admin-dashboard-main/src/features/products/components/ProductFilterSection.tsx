import { ChevronUp, Filter, RotateCcw } from "lucide-react";
import { useState } from "react";

// --- Import UI Components ---
import AvatarSelect, { Option } from "@/components/test/AvatarSelect"; //
import SearchInput from "@/components/test/SearchInput"; //
import Chip from "@/components/test/chip"; //
import { Collapse, CollapseContent, CollapseTrigger } from "@/components/ui/collapse/Collapse"; //

/**
 * =================================================================================================
 * 🧩 ORGANISM: PRODUCT FILTER SECTION
 * =================================================================================================
 * * 🎯 MỤC ĐÍCH:
 * - Gom nhóm toàn bộ các control lọc (Search, Select, Chips) vào một khu vực thống nhất.
 * - Quản lý layout Responsive: Search bên trái, Filter bên phải.
 * - Xử lý logic ẩn/hiện bộ lọc nâng cao (Advanced Filter).
 * * =================================================================================================
 */

// --- 1. MOCK DATA (Dữ liệu mẫu cho Select) ---
const STATUS_OPTIONS: Option[] = [
    { value: "active", label: "Đang bán", avatar: "https://ui-avatars.com/api/?name=A&background=dcfce7&color=166534" },
    { value: "inactive", label: "Ngừng bán", avatar: "https://ui-avatars.com/api/?name=I&background=fee2e2&color=991b1b" },
];

const BRAND_OPTIONS: Option[] = [
    { value: "nike", label: "Nike" },
    { value: "adidas", label: "Adidas" },
    { value: "puma", label: "Puma" },
];

// --- 2. TYPES ---
interface FilterState {
    keyword: string;
    status: string;
    brand: string;
    material: string;
    origin: string;
    collar: string;
    midsole: string;
    dateRange: string;
}

const INITIAL_FILTERS: FilterState = {
    keyword: "",
    status: "",
    brand: "",
    material: "",
    origin: "",
    collar: "",
    midsole: "",
    dateRange: "all",
};

export default function ProductFilterSection() {
    // State quản lý toàn bộ giá trị filter
    const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);

    // Helper: Cập nhật từng trường filter
    const handleFilterChange = (key: keyof FilterState, value: string) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
        // TODO: Tại đây có thể gọi callback `onFilterChange(newFilters)` truyền từ props
    };

    // Helper: Reset về mặc định
    const handleReset = () => {
        setFilters(INITIAL_FILTERS);
    };

    return (
        // 📦 Root Collapse: Bao bọc toàn bộ section để quản lý trạng thái Mở/Đóng advanced
        <Collapse className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 transition-all duration-300">

            {/* ================================================================= */}
            {/* 🔝 TOP SECTION: Search & Quick Actions                            */}
            {/* ================================================================= */}
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">

                {/* 👈 LEFT: Search Input */}
                <div className="w-full lg:w-1/3">
                    <SearchInput
                        value={filters.keyword}
                        onChange={(e) => handleFilterChange("keyword", e.target.value)}
                        placeholder="Tìm kiếm tên, mã PRD-..."
                        className="w-full"
                    />
                </div>

                {/* 👉 RIGHT: Quick Filters & Actions */}
                <div className="flex flex-wrap flex-1 gap-3 items-center justify-end w-full">

                    {/* Quick Filter 1: Status */}
                    <div className="w-full sm:w-40">
                        <AvatarSelect
                            options={STATUS_OPTIONS}
                            value={filters.status}
                            onChange={(val) => handleFilterChange("status", val)}
                            placeholder="Trạng thái"
                            // Ẩn label để tiết kiệm diện tích trên top bar
                            label=""
                        />
                    </div>

                    {/* Quick Filter 2: Brand */}
                    <div className="w-full sm:w-40">
                        <AvatarSelect
                            options={BRAND_OPTIONS}
                            value={filters.brand}
                            onChange={(val) => handleFilterChange("brand", val)}
                            placeholder="Thương hiệu"
                            label=""
                        />
                    </div>

                    {/* Button: Toggle Advanced Filter */}
                    <CollapseTrigger asChild>
                        <button className="h-10 px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-brand-600 hover:border-brand-200 transition-all text-sm font-medium flex items-center gap-2 group">
                            <Filter className="w-4 h-4" />
                            <span>Bộ lọc</span>
                            {/* Badge đếm số lượng filter đang active (Demo logic) */}
                            {(filters.material || filters.origin) && (
                                <span className="bg-brand-100 text-brand-700 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                                    +
                                </span>
                            )}
                        </button>
                    </CollapseTrigger>

                    {/* Button: Reset */}
                    <button
                        onClick={handleReset}
                        className="h-10 w-10 flex items-center justify-center rounded-xl text-gray-400 border border-transparent hover:border-gray-200 hover:text-red-500 hover:bg-red-50 transition-all"
                        title="Làm mới bộ lọc"
                    >
                        <RotateCcw className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* ================================================================= */}
            {/* 🔽 COLLAPSIBLE SECTION: Advanced Filters                          */}
            {/* ================================================================= */}
            <CollapseContent>
                <div className="mt-5 pt-5 border-t border-gray-100 animate-in fade-in slide-in-from-top-2 duration-300">

                    {/* Grid Layout cho các Select */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <AvatarSelect
                            label="Chất liệu (Material)"
                            options={[]} // TODO: Truyền data thật
                            value={filters.material}
                            onChange={(val) => handleFilterChange("material", val)}
                            placeholder="Chọn chất liệu"
                        />
                        <AvatarSelect
                            label="Xuất xứ (Origin)"
                            options={[]}
                            value={filters.origin}
                            onChange={(val) => handleFilterChange("origin", val)}
                            placeholder="Chọn xuất xứ"
                        />
                        <AvatarSelect
                            label="Cổ giày (Collar)"
                            options={[]}
                            value={filters.collar}
                            onChange={(val) => handleFilterChange("collar", val)}
                            placeholder="Chọn loại cổ"
                        />
                        <AvatarSelect
                            label="Đế giày (MidSole)"
                            options={[]}
                            value={filters.midsole}
                            onChange={(val) => handleFilterChange("midsole", val)}
                            placeholder="Chọn loại đế"
                        />
                    </div>

                    {/* Section: Thời gian tạo (Sử dụng Chip) */}
                    <div className="mt-4 space-y-2">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">
                            Thời gian tạo
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {/* Dùng map để render chip cho gọn */}
                            {[
                                { label: "7 ngày qua", value: "7d" },
                                { label: "30 ngày qua", value: "30d" },
                                { label: "90 ngày qua", value: "90d" },
                                { label: "Tất cả", value: "all" },
                            ].map((option) => (
                                <Chip
                                    key={option.value}
                                    type="filter"
                                    // Logic Radio: Active khi value trùng khớp state
                                    selected={filters.dateRange === option.value}
                                    // Style: Nếu chọn thì xanh (brand-soft), không thì xám
                                    variant={filters.dateRange === option.value ? "brand-soft" : "gray"}
                                    onClick={() => handleFilterChange("dateRange", option.value)}
                                >
                                    {option.label}
                                </Chip>
                            ))}
                        </div>
                    </div>

                    {/* Footer của phần Collapse: Nút thu gọn */}
                    <div className="mt-4 pt-3 border-t border-gray-100 flex justify-center">
                        <CollapseTrigger asChild>
                            <button className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1 transition-colors">
                                <ChevronUp className="w-3 h-3" /> Thu gọn
                            </button>
                        </CollapseTrigger>
                    </div>
                </div>
            </CollapseContent>
        </Collapse>
    );
}