import ComponentCard from "@/components/common/ComponentCard";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import { Button } from "@/components/ui/button/Button";
import { Select } from "@/components/ui/select/Select";
import { ChevronDown, ChevronUp, Filter } from "lucide-react";
// 🔄 [UPDATE]: Import đúng tên component mới (Collapse...)
import { Collapse, CollapseContent, CollapseTrigger } from "@/components/ui/collapse/Collapse";

/**
 * ============================================================================
 * 📚 PAGE: UI Gallery - Collapse (Accordion)
 * ============================================================================
 * * 🎯 MỤC ĐÍCH:
 * - Minh họa cách sử dụng Compound Component "Collapse".
 * - Demo trường hợp thực tế: Bộ lọc nâng cao (Advanced Filter).
 * ============================================================================
 */

export default function Collapses() {
    return (
        <div className="space-y-6">
            <PageBreadcrumb pageTitle="UI Elements / Collapse" />

            {/* CASE 1: CƠ BẢN */}
            <ComponentCard title="1. Basic Usage (Đóng mở đơn giản)">
                {/* 1. Root: Cái vỏ */}
                <Collapse className="border border-gray-200 rounded-lg p-4 bg-white">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold">Bạn có câu hỏi?</h3>

                        {/* 2. Trigger: Công tắc (Nút icon nhỏ) */}
                        <CollapseTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                <ChevronDown className="h-4 w-4" />
                            </Button>
                        </CollapseTrigger>
                    </div>

                    {/* 3. Content: Nội dung ẩn */}
                    <CollapseContent>
                        <div className="pt-4 text-sm text-gray-500">
                            Đây là nội dung ẩn. Nó được hiển thị mượt mà nhờ CSS Grid Animation.
                            Bạn có thể đặt bất cứ thứ gì vào đây.
                        </div>
                    </CollapseContent>
                </Collapse>
            </ComponentCard>

            {/* CASE 2: REAL WORLD - BỘ LỌC SẢN PHẨM */}
            <ComponentCard title="2. Advanced Filter (Bộ lọc nâng cao)">
                <div className="p-4 bg-gray-50 rounded-xl border border-dashed border-gray-300">

                    {/* Bắt đầu Component Lego */}
                    <Collapse defaultOpen={false}>

                        {/* HEADER: Chứa Search và Nút Trigger */}
                        <div className="flex flex-col sm:flex-row justify-between gap-4">
                            <input
                                className="flex-1 h-10 px-4 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                                placeholder="Tìm kiếm sản phẩm..."
                            />

                            {/* 🔘 CÔNG TẮC 1: Nút Bộ lọc (Nằm ở trên) */}
                            <CollapseTrigger asChild>
                                <Button variant="default" startIcon={<Filter className="h-4 w-4" />}>
                                    Bộ lọc nâng cao
                                </Button>
                            </CollapseTrigger>
                        </div>

                        {/* 📜 NỘI DUNG: Các ô Select */}
                        <CollapseContent>
                            <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Trạng thái</label>
                                    <Select value="" options={[]} onChange={() => { }} className="w-full" placeholder="Chọn trạng thái" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Thương hiệu</label>
                                    <Select value="" options={[]} onChange={() => { }} className="w-full" placeholder="Chọn thương hiệu" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Khoảng giá</label>
                                    <Select value="" options={[]} onChange={() => { }} className="w-full" placeholder="Tất cả" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Ngày tạo</label>
                                    <Select value="" options={[]} onChange={() => { }} className="w-full" placeholder="Mới nhất" />
                                </div>

                                {/* 🔘 CÔNG TẮC 2: Nút Thu gọn (Nằm ở dưới đáy - Tái sử dụng Trigger) */}
                                <div className="col-span-full flex justify-center mt-2">
                                    <CollapseTrigger asChild>
                                        <button className="text-xs text-gray-400 hover:text-brand-600 flex items-center gap-1 transition-colors">
                                            <ChevronUp className="h-3 w-3" /> Thu gọn bộ lọc
                                        </button>
                                    </CollapseTrigger>
                                </div>
                            </div>
                        </CollapseContent>

                    </Collapse>
                </div>
            </ComponentCard>
        </div>
    );
}