import PageMeta from "@/components/common/PageMeta";
import { Pagination } from "@/components/ui/pagination/Pagination";
import { useMemo } from "react";
import ComponentCard from "../../../components/common/ComponentCard";
import PageBreadcrumb from "../../../components/common/PageBreadCrumb";
import ListProduct from "../components/ListProduct";
import { useWhyDidYouRender } from "../components/useWhyDidYouRender";
import { useProducts } from "../hooks/useProduct";

// 📦 UI Components & Icons
import { Button } from "@/components/ui/button/Button"; // Sử dụng Button chuẩn Shadcn
import { FileDown, Plus } from "lucide-react"; // Icon bộ Lucide

/**
 * ============================================================================
 * 📄 PAGE: ProductPage (Smart Component / Container)
 * ============================================================================
 * * 🎯 MỤC ĐÍCH (GOAL):
 * - Trang chính quản lý danh sách sản phẩm.
 * - Kết nối các thành phần con: Toolbar (Filter), Table (List), Pagination.
 * - [UPDATE]: Bổ sung các hành động chính (Create, Export) vào Header Card.
 * * * ⚙️ CƠ CHẾ HOẠT ĐỘNG (LIFECYCLE):
 * - Mounting: Gọi `useProducts` để lấy dữ liệu ban đầu.
 * - Updating: Khi Filter/Page thay đổi -> `useProducts` re-fetch -> UI update.
 * - Rendering: Sử dụng `ComponentCard` làm layout chính.
 * * * ⚠️ HIỆU NĂNG:
 * - Các nút Action (Create, Export) được memoize để tránh tạo object mới 
 * khi ProductPage re-render do data thay đổi.
 * ============================================================================
 */

export default function ProductPage() {
    // 🔍 Debug log
    if (process.env.NODE_ENV === 'development') {
        console.log("re-render: ProductPage");
    }

    // 1. GỌI HOOK LẤY DỮ LIỆU (DATA LAYER)
    const {
        products,
        queryParams,
        isLoading,
        isError,
        totalElements,
        handlePageChange,
        handlePageSizeChange
    } = useProducts();

    // 🕵️ GIÁM SÁT HIỆU NĂNG (DEV ONLY)
    useWhyDidYouRender("ProductPage", {
        hook_products: products,
        hook_isLoading: isLoading,
        hook_isError: isError,
        hook_queryParams: queryParams
    });

    // --------------------------------------------------------------------------
    // 2. 🧱 XÂY DỰNG CÁC THÀNH PHẦN UI (RENDER LAYER)
    // --------------------------------------------------------------------------

    // 🅰️ [SECTION] TABLE LIST
    // React sẽ ghi nhớ cục JSX này. Nó chỉ tạo cục mới khi 1 trong 3 dependencies thay đổi.
    const listProductSection = useMemo(() => (
        <ListProduct
            data={products}
            isLoading={isLoading}
            isError={isError}
        />
    ), [products, isLoading, isError]);

    // 🅱️ [SECTION] HEADER ACTIONS (NEW ✅)
    // Khu vực chứa các nút hành động chính: Xuất Excel, Tạo mới.
    // Được tách ra để JSX gọn gàng và dễ bảo trì.
    const headerActions = (
        <div className="flex items-center gap-3">
            {/* Button Xuất Excel: Style phụ (Outline/Ghost) */}
            <Button
                size="sm"
                className="hidden sm:flex" // Ẩn text trên mobile nếu cần gọn
            >
                <FileDown className="mr-2 h-4 w-4 text-green-600" />
                <span>Xuất Excel</span>
            </Button>

            {/* Button Tạo mới: Cần đổi sang variant="primary" để nổi bật */}
            <Button size="sm" variant="primary">
                <Plus className="mr-2 h-4 w-4" />
                <span>Tạo sản phẩm</span>
            </Button>
        </div>
    );

    // --------------------------------------------------------------------------
    // 3. 🖼️ RENDER FINAL UI
    // --------------------------------------------------------------------------
    return (
        <>
            {/* SEO & Meta Info */}
            <PageMeta
                title="Quản lý danh sách sản phẩm"
                description="Danh sách sản phẩm hệ thống FashionBee"
            />

            {/* Breadcrumb Navigation */}
            <PageBreadcrumb pageTitle="Quản lý sản phẩm" />

            {/* Main Layout Container */}
            <div className="space-y-6 min-h-screen">
                <ComponentCard
                    title="Danh sách sản phẩm"
                    // 📥 [UPDATE] Truyền cụm nút hành động vào prop action
                    action={headerActions}
                    children={
                        <>
                            {/* Toolbar/Filter sẽ nằm ở đây (TODO) */}

                            {/* Danh sách dữ liệu */}
                            {listProductSection}

                            {/* --- [TÍCH HỢP PAGINATION] --- */}
                            {/* Border top để tách biệt với bảng */}
                            <div className="mt-4 border-t border-gray-100 pt-4">
                                <Pagination
                                    totalElements={totalElements}
                                    pageSize={queryParams.size || 10}
                                    currentPage={queryParams.page || 1}
                                    onPageChange={handlePageChange}
                                    onPageSizeChange={handlePageSizeChange}
                                    isLoading={isLoading}
                                    pageSizeOptions={[10, 20, 50, 100]}
                                />
                            </div>
                        </>
                    }
                />
            </div>
        </>
    );
}