import { Bell, ChevronRight, FileDown, Mail, Plus, Settings, Trash2 } from "lucide-react";
import ComponentCard from "../../components/common/ComponentCard";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
// 📥 Import Button chuẩn từ hệ thống UI
import { Button } from "@/components/ui/button/Button";

/**
 * ============================================================================
 * 📚 PAGE: UI Gallery - Buttons
 * ============================================================================
 * * 🎯 MỤC ĐÍCH:
 * - Trưng bày toàn bộ "bộ sưu tập" nút bấm của hệ thống.
 * - Giúp Developer mới vào dự án biết cách chọn nút đúng ngữ cảnh.
 * - Kiểm tra hiển thị (Visual Regression Testing) cho các trạng thái.
 * * ⚙️ CẤU TRÚC:
 * - 1. Variants: Các màu sắc/phong cách chủ đạo.
 * - 2. Sizes: Các kích thước hỗ trợ.
 * - 3. States: Loading, Disabled, Icon combinations.
 * - 4. Real-world Examples: Các nút thực tế hay dùng (Tạo, Xuất, Xóa).
 * ============================================================================
 */

export default function Buttons() {
  return (
    <div className="space-y-6">
      <PageBreadcrumb pageTitle="UI Elements / Buttons" />

      {/* ================================================================= */}
      {/* 1. SECTION: VARIANTS (PHONG CÁCH & MÀU SẮC)                       */}
      {/* ================================================================= */}
      <ComponentCard title="1. Variants (Màu sắc & Ngữ nghĩa)">
        <div className="p-4 flex flex-wrap gap-6 items-start">

          {/* Default (Input Style) */}
          <div className="flex flex-col items-center gap-2">
            <Button variant="default">Default Button</Button>
            <span className="text-xs text-gray-400 font-mono">variant="default"</span>
            <span className="text-[10px] text-gray-400">(Giống Input Field)</span>
          </div>

          {/* Primary (Brand Solid) */}
          <div className="flex flex-col items-center gap-2">
            <Button variant="primary">Primary Action</Button>
            <span className="text-xs text-gray-400 font-mono">variant="primary"</span>
            <span className="text-[10px] text-gray-400">(Hành động chính)</span>
          </div>

          {/* Destructive (Danger) */}
          <div className="flex flex-col items-center gap-2">
            <Button variant="destructive">Destructive</Button>
            <span className="text-xs text-gray-400 font-mono">variant="destructive"</span>
            <span className="text-[10px] text-gray-400">(Xóa, Hủy)</span>
          </div>

          {/* Secondary (Gray) */}
          <div className="flex flex-col items-center gap-2">
            <Button variant="secondary">Secondary</Button>
            <span className="text-xs text-gray-400 font-mono">variant="secondary"</span>
          </div>

          {/* Ghost (Transparent) */}
          <div className="flex flex-col items-center gap-2">
            <Button variant="ghost">Ghost Button</Button>
            <span className="text-xs text-gray-400 font-mono">variant="ghost"</span>
            <span className="text-[10px] text-gray-400">(Trong bảng/Menu)</span>
          </div>

          {/* Link (Anchor) */}
          <div className="flex flex-col items-center gap-2">
            <Button variant="link">Link Button</Button>
            <span className="text-xs text-gray-400 font-mono">variant="link"</span>
          </div>
        </div>
      </ComponentCard>

      {/* ================================================================= */}
      {/* 2. SECTION: SIZES (KÍCH THƯỚC)                                    */}
      {/* ================================================================= */}
      <ComponentCard title="2. Sizes (Kích thước)">
        <div className="p-4 flex flex-wrap items-end gap-6">

          {/* Small (36px) */}
          <div className="flex flex-col items-center gap-2">
            <Button size="sm" variant="primary">Small</Button>
            <span className="text-xs text-gray-400 font-mono">size="sm" (36px)</span>
          </div>

          {/* Default (40px) */}
          <div className="flex flex-col items-center gap-2">
            <Button size="default" variant="primary">Default</Button>
            <span className="text-xs text-gray-400 font-mono">size="default" (40px)</span>
          </div>

          {/* Large (44px) */}
          <div className="flex flex-col items-center gap-2">
            <Button size="lg" variant="primary">Large Button</Button>
            <span className="text-xs text-gray-400 font-mono">size="lg" (44px)</span>
          </div>

          {/* Icon Only (Square) */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex gap-2">
              <Button size="icon" variant="default"><Settings className="h-4 w-4" /></Button>
              <Button size="icon" variant="primary"><Plus className="h-4 w-4" /></Button>
              <Button size="icon" variant="destructive"><Trash2 className="h-4 w-4" /></Button>
              <Button size="icon" variant="ghost"><Bell className="h-4 w-4" /></Button>
            </div>
            <span className="text-xs text-gray-400 font-mono">size="icon"</span>
          </div>
        </div>
      </ComponentCard>

      {/* ================================================================= */}
      {/* 3. SECTION: ICONS & PLACEMENT (VỊ TRÍ ICON)                       */}
      {/* ================================================================= */}
      <ComponentCard title="3. Icon Placement (Vị trí Icon)">
        <div className="p-4 flex flex-wrap gap-4">

          {/* Start Icon */}
          <Button variant="default" startIcon={<Mail className="h-4 w-4" />}>
            Login with Email
          </Button>

          <Button variant="primary" startIcon={<Plus className="h-4 w-4" />}>
            Create Item
          </Button>

          {/* End Icon */}
          <Button variant="default" endIcon={<ChevronRight className="h-4 w-4" />}>
            Next Step
          </Button>

          {/* Both Icons (Hiếm dùng nhưng vẫn test) */}
          <Button variant="secondary" startIcon={<Settings className="h-4 w-4" />} endIcon={<ChevronRight className="h-4 w-4" />}>
            Configure
          </Button>
        </div>
      </ComponentCard>

      {/* ================================================================= */}
      {/* 4. SECTION: STATES (TRẠNG THÁI LOADING / DISABLED)                */}
      {/* ================================================================= */}
      <ComponentCard title="4. Loading & Disabled States">
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Loading States */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gray-500 uppercase">Loading State</h4>
            <div className="flex flex-wrap gap-3">
              <Button isLoading variant="primary">Saving...</Button>
              <Button isLoading variant="default">Loading data</Button>
              <Button isLoading variant="ghost">Please wait</Button>
              {/* Test Loading đè lên Icon */}
              <Button isLoading variant="default" startIcon={<Plus className="h-4 w-4" />}>
                Add New (Loading)
              </Button>
            </div>
          </div>

          {/* Disabled States */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gray-500 uppercase">Disabled State</h4>
            <div className="flex flex-wrap gap-3">
              <Button disabled variant="primary">Disabled Primary</Button>
              <Button disabled variant="default">Disabled Default</Button>
              <Button disabled variant="destructive">Disabled Danger</Button>
            </div>
          </div>
        </div>
      </ComponentCard>

      {/* ================================================================= */}
      {/* 5. SECTION: REAL WORLD USE CASES (VÍ DỤ THỰC TẾ)                  */}
      {/* ================================================================= */}
      <ComponentCard title="5. Real-world Examples (Thực tế dự án)">
        <div className="p-4 space-y-4">
          <p className="text-sm text-gray-500 italic mb-4">
            Các mẫu nút thường dùng nhất trong trang Quản lý sản phẩm.
          </p>

          <div className="flex flex-wrap items-center gap-4 border border-dashed border-gray-200 p-6 rounded-lg bg-gray-50">

            {/* 1. Nút Xuất Excel (Style Default - Input-like) */}
            <Button variant="default" startIcon={<FileDown className="h-4 w-4 text-green-600" />}>
              Xuất Excel
            </Button>

            {/* 2. Nút Tạo mới (Style Primary - Solid) */}
            <Button variant="primary" startIcon={<Plus className="h-4 w-4" />}>
              Tạo sản phẩm
            </Button>

            {/* 3. Nút Lọc (Style Secondary) */}
            <Button variant="secondary" size="sm">
              Làm mới bộ lọc
            </Button>

            {/* 4. Nút Xóa (Style Destructive) */}
            <Button variant="destructive" size="icon">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </ComponentCard>

    </div>
  );
}