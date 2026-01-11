import { useState } from "react";
import ComponentCard from "../../components/common/ComponentCard";
import AppliedFilters, { ActiveFilterItem } from "../../components/test/AppliedFilters"; // Import component vừa tạo

export default function FilterDemoPage() {
  // State quản lý danh sách filter
  const [activeFilters, setActiveFilters] = useState<ActiveFilterItem[]>([
    { id: "1", label: "Thương hiệu", value: "Nike", },
    { id: "2", label: "Trạng thái", value: "Còn hàng", },
    { id: "3", label: "Màu sắc", value: "Đen", },
    { id: "4", label: "Size", value: "42", },
    { id: "5", label: "Khoảng giá", value: "1tr - 2tr", },
  ]);

  // Hành động: Xóa 1 filter
  const handleRemove = (id: string) => {
    setActiveFilters((prev) => prev.filter((item) => item.id !== id));
  };

  // Hành động: Xóa tất cả
  const handleClearAll = () => {
    setActiveFilters([]);
  };

  return (
    <div className="space-y-6">
      {/* --- CASE 1: FULL FEATURES (Có nút xóa) --- */}
      <ComponentCard title="ActiveFilters (Interactive Mode)">
        <div className="mb-4">
          <p className="text-sm text-gray-500 mb-2">
            Trường hợp này Parent truyền đủ <code>onRemove</code> và <code>onClearAll</code>.
          </p>
          <AppliedFilters
            filters={activeFilters}
            onRemove={handleRemove}
            onClearAll={handleClearAll}
            maxVisible={3}
          />
        </div>

        {activeFilters.length === 0 && (
          <button
            onClick={() => window.location.reload()}
            className="text-sm text-brand-600 underline hover:text-brand-700"
          >
            Reset Demo Data
          </button>
        )}
      </ComponentCard>

      {/* --- CASE 2: READ-ONLY (Không có nút xóa) --- */}
      <ComponentCard title="ActiveFilters (Read-only / Display Only)">
        <div className="mb-4">
          <p className="text-sm text-gray-500 mb-2">
            Trường hợp này Parent <b>KHÔNG</b> truyền <code>onRemove</code> hay <code>onClearAll</code>.
            Dùng để hiển thị lịch sử hoặc tóm tắt thông tin.
          </p>

          {/* CHỈ TRUYỀN FILTERS, KHÔNG TRUYỀN HÀM XỬ LÝ */}
          <AppliedFilters
            filters={[
              { id: "10", label: "Đơn hàng", value: "#DH-1234" },
              { id: "11", label: "Khách hàng", value: "Nguyễn Văn A" },
              { id: "12", label: "Ngày tạo", value: "25/12/2025" },
              { id: "13", label: "Ngày tạo", value: "25/12/2025" },
              { id: "14", label: "Ngày tạo", value: "25/12/2025" },
              { id: "15", label: "Ngày tạo", value: "25/12/2025" }
            ]}
            maxVisible={4}
          />
        </div>
      </ComponentCard>
    </div>
  );
}