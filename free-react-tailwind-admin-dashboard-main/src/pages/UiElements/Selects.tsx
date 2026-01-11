import { Select, SelectOption } from "@/components/ui/select/Select";
import { useState } from "react";
import ComponentCard from "../../components/common/ComponentCard";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";

/**
 * ============================================================================
 * 📚 PAGE: UI Gallery - Selects (Dropdown)
 * ============================================================================
 * * 🎯 MỤC ĐÍCH:
 * - Demo các biến thể của Select Component.
 * - Kiểm tra hiển thị Width, Disabled, và Data Binding.
 * ============================================================================
 */

// 1. Dữ liệu mẫu (Mock Data)
const frameworkOptions: SelectOption[] = [
    { label: "React.js", value: "react" },
    { label: "Vue.js", value: "vue" },
    { label: "Angular", value: "angular" },
    { label: "Svelte", value: "svelte" },
    { label: "Next.js", value: "next" },
];

const statusOptions: SelectOption[] = [
    { label: "🟢 Hoạt động (Active)", value: 1 },
    { label: "🔴 Đã khóa (Blocked)", value: 0 },
    { label: "🟡 Chờ duyệt (Pending)", value: 2 },
];

const brandOptions: SelectOption[] = [
    { label: "Nike", value: "nike" },
    { label: "Adidas", value: "adidas" },
    { label: "Puma", value: "puma" },
    { label: "New Balance", value: "nb" },
];

export default function Selects() {
    // State quản lý giá trị của từng Select demo
    const [framework, setFramework] = useState<string>("");
    const [status, setStatus] = useState<number | string>(""); // Demo số
    const [brand, setBrand] = useState<string>("nike"); // Demo có giá trị mặc định

    return (
        <div className="space-y-6">
            <PageBreadcrumb pageTitle="UI Elements / Selects" />

            {/* ================================================================= */}
            {/* 1. SECTION: BASIC & WIDTHS (CƠ BẢN & ĐỘ RỘNG)                     */}
            {/* ================================================================= */}
            <ComponentCard title="1. Basic & Custom Widths">
                <div className="p-4 space-y-6">
                    <p className="text-sm text-gray-500 italic">
                        Select component hỗ trợ tùy chỉnh độ rộng thông qua prop `className`.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                        {/* Auto Width (Mặc định min-w-[70px]) */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Auto Width</label>
                            <Select
                                placeholder="Chọn..."
                                options={frameworkOptions}
                                value={framework}
                                onChange={setFramework}
                            />
                        </div>

                        {/* Fixed Width (w-64) */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Fixed Width (w-64)</label>
                            <Select
                                className="w-64"
                                placeholder="Chọn Framework"
                                options={frameworkOptions}
                                value={framework}
                                onChange={setFramework}
                            />
                        </div>

                        {/* Full Width (w-full) */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Full Width</label>
                            <Select
                                className="w-full"
                                placeholder="Chọn Framework"
                                options={frameworkOptions}
                                value={framework}
                                onChange={setFramework}
                            />
                        </div>
                    </div>

                    <div className="p-3 bg-gray-50 rounded text-xs text-gray-500 font-mono border border-dashed border-gray-200">
                        Selected Value: {framework || "(empty)"}
                    </div>
                </div>
            </ComponentCard>

            {/* ================================================================= */}
            {/* 2. SECTION: STATES (TRẠNG THÁI)                                   */}
            {/* ================================================================= */}
            <ComponentCard title="2. States (Disabled & Default Value)">
                <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Default Selected */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                            Có giá trị mặc định (Default: Nike)
                        </label>
                        <Select
                            className="w-full"
                            options={brandOptions}
                            value={brand}
                            onChange={setBrand}
                        />
                    </div>

                    {/* Disabled State */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                            Disabled (Vô hiệu hóa)
                        </label>
                        <Select
                            className="w-full"
                            disabled
                            placeholder="Không thể chọn"
                            options={brandOptions}
                            value=""
                            onChange={() => { }}
                        />
                    </div>
                </div>
            </ComponentCard>

            {/* ================================================================= */}
            {/* 3. SECTION: REAL WORLD USE CASE (VÍ DỤ THỰC TẾ)                   */}
            {/* ================================================================= */}
            <ComponentCard title="3. Real-world Examples (Bộ lọc)">
                <div className="p-4">
                    <p className="text-sm text-gray-500 italic mb-4">
                        Mô phỏng thanh lọc dữ liệu thường dùng trong trang Quản lý.
                    </p>

                    <div className="p-4 bg-white border border-gray-200 rounded-xl shadow-sm flex flex-wrap gap-3 items-center">
                        {/* Search Input giả lập */}
                        <input
                            type="text"
                            placeholder="Tìm kiếm..."
                            className="px-3 py-2 text-sm border border-gray-200 rounded-lg w-full sm:w-auto flex-1 min-w-[200px]"
                        />

                        {/* Filter 1: Trạng thái */}
                        <div className="w-full sm:w-[180px]">
                            <Select
                                className="w-full"
                                placeholder="Trạng thái"
                                options={statusOptions}
                                value={status}
                                onChange={setStatus}
                            />
                        </div>

                        {/* Filter 2: Thương hiệu */}
                        <div className="w-full sm:w-[150px]">
                            <Select
                                className="w-full"
                                placeholder="Thương hiệu"
                                options={brandOptions}
                                value={brand}
                                onChange={setBrand}
                            />
                        </div>

                        {/* Reset Button */}
                        <button
                            onClick={() => { setStatus(""); setBrand(""); }}
                            className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                        >
                            Reset
                        </button>
                    </div>

                    <div className="mt-4 p-3 bg-gray-900 text-green-400 rounded-lg text-xs font-mono">
                        {`// Filter Params output:`} <br />
                        {JSON.stringify({ status, brand }, null, 2)}
                    </div>
                </div>
            </ComponentCard>
        </div>
    );
}