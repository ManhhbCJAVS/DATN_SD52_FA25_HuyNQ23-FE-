import { useValidatedSearchParams } from "@/hooks/useValidatedSearchParams";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";
import { productParamsSchema } from "../schemas/productParams.schema";
import { prodService } from "../services/prod.service";

/**
 * ============================================================================
 * 🧠 HOOK: useProducts (Smart Hook / Data Controller)
 * ============================================================================
 * * 🎯 MỤC ĐÍCH:
 * - Quản lý toàn bộ vòng đời dữ liệu của trang Sản phẩm.
 * - Kết nối giữa URL State (useValidatedSearchParams) và Server State (React Query).
 * * ⚙️ CHIẾN LƯỢC VALIDATION 2 LỚP (2-LAYER DEFENSE):
 * - Lớp 1 (Kỹ thuật): Zod Schema chặn các lỗi cú pháp, kiểu dữ liệu, giới hạn số.
 * - Lớp 2 (Nghiệp vụ): Logic trong useEffect chặn các lỗi logic (VD: Page > TotalPages).
 * * ⚠️ LƯU Ý:
 * - Hook này sẽ re-render mỗi khi URL thay đổi. Đảm bảo các component con 
 * sử dụng `React.memo` hoặc `useMemo` nếu cần tối ưu hiệu năng.
 * ============================================================================
 */

export const useProducts = () => {
    // --------------------------------------------------------------------------
    // 1. 📥 SETUP URL STATE & LAYER 1 VALIDATION
    // Thay thế hoàn toàn useState truyền thống.
    // --------------------------------------------------------------------------
    const [queryParams, setQueryParams] = useValidatedSearchParams(
        productParamsSchema,            // Luật lệ validation
        { page: 1, size: 10 },          // Giá trị mặc định
        ["q", "status", "size", "page"] // Thứ tự ưu tiên trên URL
    );

    // --------------------------------------------------------------------------
    // 2. 📡 DATA FETCHING (SERVER STATE)
    // Gọi API dựa trên queryParams đã được "làm sạch" ở bước 1.
    // --------------------------------------------------------------------------
    const { data, isLoading, isError } = useQuery({
        // 🔄 Key thay đổi -> Tự động gọi lại API
        queryKey: ["products", queryParams],

        queryFn: () => {
            // [LOGIC]: Backend đếm từ 0, Frontend đếm từ 1 -> Trừ 1
            const pageIndex = queryParams.page > 0 ? queryParams.page - 1 : 0;
            return prodService.findProducts({ ...queryParams, page: pageIndex });
        },

        // ⚡ UX: Giữ dữ liệu cũ khi đang tải trang mới (tránh nháy trắng trang)
        placeholderData: (prev) => prev,
    });

    // ⚡ Memoize dữ liệu trả về để tránh tính toán lại không cần thiết
    const products = useMemo(() => data?.data?.content || [], [data]);
    const totalElements = data?.data?.totalElements || 0;
    const totalPages = data?.data?.totalPages || 0;

    // --------------------------------------------------------------------------
    // 3. 🛡️ LAYER 2 VALIDATION (LOGIC NGHIỆP VỤ SAU KHI CÓ DATA)
    // Zod không thể biết Database có bao nhiêu trang, nên cần check ở đây.
    // --------------------------------------------------------------------------
    useEffect(() => {
        // Chỉ chạy khi đã tải xong dữ liệu
        if (!isLoading && totalElements > 0) {
            // [AUTO-FIX]: Nếu đang ở trang 100 mà Server báo chỉ có 10 trang -> Reset về 1
            if (queryParams.page > totalPages) {
                console.warn(`[Logic Fix] Page ${queryParams.page} > Total ${totalPages}. Resetting to 1.`);
                // Hook sẽ tự động xóa "page=1" khỏi URL vì trùng mặc định (Clean URL)
                setQueryParams({ page: 1 });
            }
        }
    }, [totalElements, totalPages, isLoading, queryParams.page, setQueryParams]);

    // --------------------------------------------------------------------------
    // 4. 🎮 ACTION HANDLERS (Hàm cho UI)
    // --------------------------------------------------------------------------

    // Chuyển trang
    const handlePageChange = (newPage: number) => {
        // 🛡️ Validate sơ bộ tại Client để UI phản hồi nhanh
        if (newPage > totalPages) newPage = totalPages;

        // 📤 Cập nhật URL -> Kích hoạt vòng lặp gọi lại API
        setQueryParams({ page: newPage });
    };

    // Đổi kích thước trang
    const handlePageSizeChange = (newSize: number) => {
        // [CRITICAL]: Khi đổi size, số lượng trang thay đổi -> Luôn reset về trang 1
        // để tránh lỗi người dùng đang ở trang 10 (size 10), đổi sang size 100 thì trang 10 mất.
        setQueryParams({ size: newSize, page: 1 });
    };

    return {
        products,
        totalElements,
        totalPages,
        isLoading,
        isError,
        queryParams,
        setQueryParams, // Export để các component Filter khác (Search box) tự dùng
        handlePageChange,
        handlePageSizeChange
    };
};