import ComponentCard from "@/components/common/ComponentCard";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import Chip, { ChipInput } from "@/components/test/chip"; // Đảm bảo đường dẫn import đúng
import { Check, CheckCircle2, Star } from "lucide-react";
import { useState } from "react";

/**
 * ============================================================================
 * 📚 PAGE: UI Gallery - Chips (Tags & Badges)
 * ============================================================================
 * * 🎯 MỤC ĐÍCH:
 * - Trưng bày các biến thể của Chip (Filled, Soft, Outlined).
 * - Demo chức năng tương tác: Xóa chip, Chọn nhiều (Checkbox), Chọn 1 (Radio).
 * - Demo ChipInput: Nhập liệu dạng tag.
 * ============================================================================
 */

export default function Chips() {
    // --- STATE 1: Demo ChipInput ---
    const [tags, setTags] = useState<string[]>(["React", "TypeScript", "Tailwind"]);

    // --- STATE 2: Demo Multi-Select (Chọn nhiều - Checkbox) ---
    const [selectedFilters, setSelectedFilters] = useState<string[]>(["All"]);
    const filters = ["All", "Active", "Pending", "Blocked"];

    const handleToggleFilter = (filter: string) => {
        if (filter === "All") {
            setSelectedFilters(["All"]);
            return;
        }
        let newFilters = selectedFilters.filter(f => f !== "All");
        if (newFilters.includes(filter)) {
            newFilters = newFilters.filter(f => f !== filter);
        } else {
            newFilters.push(filter);
        }
        if (newFilters.length === 0) newFilters = ["All"];
        setSelectedFilters(newFilters);
    };

    // --- STATE 3: Demo Single-Choice (Chọn 1 - Radio) [NEW] ---
    const [dateRange, setDateRange] = useState<string>("7d"); // Mặc định chọn 7 ngày
    const dateOptions = [
        { label: "7 ngày qua", value: "7d" },
        { label: "30 ngày qua", value: "30d" },
        { label: "90 ngày qua", value: "90d" },
        { label: "Tất cả", value: "all" },
    ];

    return (
        <div className="space-y-6">
            <PageBreadcrumb pageTitle="UI Elements / Chips" />

            {/* ================================================================= */}
            {/* 1. SECTION: VISUAL VARIANTS                                       */}
            {/* ================================================================= */}
            <ComponentCard title="1. Variants (Màu sắc & Phong cách)">
                <div className="p-4 space-y-6">
                    {/* A. FILLED STYLE */}
                    <div>
                        <h4 className="text-sm font-semibold text-gray-500 mb-3 uppercase">Filled (Màu đặc)</h4>
                        <div className="flex flex-wrap gap-3">
                            <Chip variant="brand-filled">Brand Filled</Chip>
                            <Chip variant="success-filled">Success</Chip>
                            <Chip variant="warning-filled">Warning</Chip>
                            <Chip variant="error-filled">Error</Chip>
                            <Chip variant="gray">Gray / Neutral</Chip>
                        </div>
                    </div>

                    {/* B. SOFT STYLE */}
                    <div>
                        <h4 className="text-sm font-semibold text-gray-500 mb-3 uppercase">Soft / Pastel (Nhẹ nhàng)</h4>
                        <div className="flex flex-wrap gap-3">
                            <Chip variant="brand-soft">Brand Soft</Chip>
                            <Chip variant="success-soft">Success Soft</Chip>
                            <Chip variant="warning-soft">Warning Soft</Chip>
                            <Chip variant="error-soft">Error Soft</Chip>
                        </div>
                    </div>

                    {/* C. OUTLINED STYLE */}
                    <div>
                        <h4 className="text-sm font-semibold text-gray-500 mb-3 uppercase">Outlined (Viền)</h4>
                        <div className="flex flex-wrap gap-3">
                            <Chip variant="brand-outlined">Brand Outline</Chip>
                            <Chip variant="success-outlined">Success Outline</Chip>
                            <Chip variant="warning-outlined">Warning Outline</Chip>
                            <Chip variant="error-outlined">Error Outline</Chip>
                        </div>
                    </div>
                </div>
            </ComponentCard>

            {/* ================================================================= */}
            {/* 2. SECTION: SIZES & ICONS                                         */}
            {/* ================================================================= */}
            <ComponentCard title="2. Sizes & Icons">
                <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold text-gray-500 uppercase">Sizes</h4>
                        <div className="flex items-center gap-3">
                            <Chip size="sm" variant="brand-soft">Small</Chip>
                            <Chip size="md" variant="brand-soft">Medium</Chip>
                            <Chip size="lg" variant="brand-soft">Large</Chip>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold text-gray-500 uppercase">With Icons & Avatar</h4>
                        <div className="flex flex-wrap gap-3">
                            <Chip variant="brand-filled" leadingIcon={<Star size={14} fill="currentColor" />}>
                                Premium
                            </Chip>
                            <Chip variant="success-soft" leadingIcon={<CheckCircle2 size={16} />}>
                                Completed
                            </Chip>
                            <Chip
                                variant="gray"
                                className="rounded-full pr-4 pl-1 py-1"
                                avatar={
                                    <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-xs overflow-hidden">
                                        <img src="https://i.pravatar.cc/100?img=3" alt="User" />
                                    </div>
                                }
                            >
                                Jane Doe
                            </Chip>
                        </div>
                    </div>
                </div>
            </ComponentCard>

            {/* ================================================================= */}
            {/* 3. SECTION: INTERACTIVE (TƯƠNG TÁC)                               */}
            {/* ================================================================= */}
            <ComponentCard title="3. Interactive Modes">
                <div className="p-4 space-y-8">

                    {/* A. REMOVABLE */}
                    <div>
                        <h4 className="text-sm font-semibold text-gray-500 mb-3">Removable Chips (Nút xóa)</h4>
                        <div className="flex flex-wrap gap-3">
                            <Chip variant="brand-soft" removable onRemove={() => alert("Xóa!")}>
                                Tag 1
                            </Chip>
                            <Chip variant="error-outlined" removable onRemove={() => { }}>
                                Invalid Item
                            </Chip>
                        </div>
                    </div>

                    {/* B. MULTI-SELECT (CHECKBOX) */}
                    <div>
                        <h4 className="text-sm font-semibold text-gray-500 mb-3">Multi-Select (Chọn nhiều - Checkbox)</h4>
                        <div className="flex flex-wrap gap-2">
                            {filters.map(filter => (
                                <Chip
                                    key={filter}
                                    type="choice" // Hoặc "filter"
                                    // Logic chọn: Nếu nằm trong mảng -> Active
                                    selected={selectedFilters.includes(filter)}
                                    variant={selectedFilters.includes(filter) ? "brand-filled" : "gray"}
                                    onClick={() => handleToggleFilter(filter)}
                                    leadingIcon={selectedFilters.includes(filter) && <Check size={14} />}
                                >
                                    {filter}
                                </Chip>
                            ))}
                        </div>
                        <p className="mt-2 text-xs text-gray-400">Values: {selectedFilters.join(", ")}</p>
                    </div>

                    {/* C. SINGLE-SELECT (RADIO) [NEW SECTION] */}
                    <div className="p-4 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                        <h4 className="text-sm font-semibold text-gray-500 mb-3">Single Choice (Chọn 1 - Radio)</h4>

                        <div className="flex flex-wrap gap-2">
                            {dateOptions.map((option) => (
                                <Chip
                                    key={option.value}
                                    type="filter" // Để có ngữ nghĩa Toggle

                                    // ⚡ LOGIC QUAN TRỌNG: Chỉ active khi value trùng khớp state
                                    selected={dateRange === option.value}

                                    // 🎨 Style: Chọn thì xanh (soft), không thì xám
                                    variant={dateRange === option.value ? "brand-soft" : "gray"}

                                    // 🖱️ Event: Set thẳng giá trị vào state (thay thế giá trị cũ)
                                    onClick={() => setDateRange(option.value)}
                                >
                                    {option.label}
                                </Chip>
                            ))}
                        </div>

                        <p className="mt-2 text-xs text-gray-400">
                            Đang lọc theo: <span className="font-mono font-bold text-brand-600">{dateRange}</span>
                        </p>
                    </div>

                </div>
            </ComponentCard>

            {/* ================================================================= */}
            {/* 4. SECTION: CHIP INPUT                                            */}
            {/* ================================================================= */}
            <ComponentCard title="4. Chip Input (Nhập liệu dạng thẻ)">
                <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <ChipInput
                            label="Skills"
                            placeholder="Type & Enter..."
                            chips={tags}
                            onChange={setTags}
                            chipVariant="brand-soft"
                        />
                        <p className="mt-2 text-xs text-gray-400">Values: {JSON.stringify(tags)}</p>
                    </div>
                    <div>
                        <ChipInput
                            label="Email (Error Demo)"
                            placeholder="Add email..."
                            chips={["invalid-email"]}
                            onChange={() => { }}
                            chipVariant="error-soft"
                            error="Email không hợp lệ"
                        />
                    </div>
                </div>
            </ComponentCard>

        </div>
    );
}