import { useCallback, useEffect, useMemo, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { z } from "zod";

/**
 * ============================================================================
 * ⚓ HOOK: useValidatedSearchParams (Core Logic - URL State Manager)
 * ============================================================================
 * * 🎯 MỤC ĐÍCH (GOAL):
 * - Thay thế `useState` truyền thống bằng việc lưu trạng thái trực tiếp lên URL Query String.
 * - Biến URL thành "Single Source of Truth" (Nguồn sự thật duy nhất).
 * - Đảm bảo URL luôn Sạch (Clean), Đúng (Valid) và Đẹp (Ordered).
 * 
 * * ⚙️ CƠ CHẾ HOẠT ĐỘNG (LIFECYCLE):
 * - 1. MOUNTING 📥: Khi F5 hoặc mới vào trang, hook đọc URL hiện tại -> Validate qua Zod Schema.
 * Nếu URL sai (vd: ?page=abc), Zod tự động sửa thành giá trị mặc định (nhờ .catch()).
 * - 2. UPDATING 🔄: Khi gọi `setParams`, hook tính toán URL mới -> Loại bỏ các giá trị trùng với default.
 * - 3. SYNCING 🛡️: Nếu người dùng cố tình nhập tay URL rác trên trình duyệt, 
 * Hook phát hiện sự sai lệch giữa "URL thực tế" và "URL hợp lệ" -> Tự động Replace URL ngay lập tức.
 * * ⚠️ TÁC ĐỘNG HIỆU NĂNG (PERFORMANCE):
 * - Hook này sử dụng `useSearchParams` -> BẤT KỲ thay đổi nào trên URL sẽ kích hoạt Re-render.
 * - Đây là hành vi mong muốn để UI đồng bộ, nhưng hạn chế dùng hook này ở các component con nằm quá sâu.
 * * 📝 HƯỚNG DẪN SỬ DỤNG (USAGE):
 * const [params, setParams] = useValidatedSearchParams(
 * productSchema, 
 * { page: 1, size: 10 }, 
 * ["q", "size", "page"] // Thứ tự ưu tiên
 * );
 * ============================================================================
 */

export function useValidatedSearchParams<T extends z.ZodObject<z.ZodRawShape>>(
    schema: T,                  // 🛡️ Luật lệ validation (Zod Schema)
    defaultValues: z.infer<T>,  // 📥 Giá trị mặc định (Fallback)
    keyOrder: string[] = ["q", "size", "page"] // 🎨 Thứ tự hiển thị trên URL
) {
    // 🔄 Hook của React Router: Thay đổi state này sẽ làm component re-render
    const [searchParams, setSearchParams] = useSearchParams();

    // ⚡ PERFORMANCE: Dùng useRef để cố định tham chiếu của defaultValues.
    // Tại sao? Nếu truyền object {page: 1...} trực tiếp vào hook mà không wrap useMemo ở ngoài,
    // nó sẽ tạo object mới mỗi lần render -> gây loop useEffect vô tận.
    const defaultsRef = useRef(defaultValues);

    // Định nghĩa kiểu dữ liệu đầu ra dựa trên Schema (Type Inference)
    type Output = z.infer<T>;

    // ⚡ [FIX] PERFORMANCE: Giữ tham chiếu ổn định cho keyOrder
    // Lý do: Nếu parent truyền inline array ["q", "page"], nó sẽ tạo mảng mới mỗi lần render.
    // useRef giúp ta bỏ qua sự thay đổi tham chiếu đó.
    const keyOrderRef = useRef(keyOrder);

    // --------------------------------------------------------------------------
    // 1. [LOGIC] ĐỌC & VALIDATE URL (READ PHASE)
    // Chạy mỗi khi URL thay đổi.
    // --------------------------------------------------------------------------
    const params = useMemo(() => {
        // 📥 B1: Chuyển URLSearchParams (Map-like) thành Plain Object (JSON)
        // VD: "?page=2&size=10" -> { page: "2", size: "10" }
        const paramsObject = Object.fromEntries(searchParams.entries());

        // 🛡️ B2: Parse & Validate bằng Zod
        // - .safeParse: Không throw error, trả về object kết quả.
        // - z.coerce: Tự động ép kiểu chuỗi "2" -> số 2.
        // - .catch(): Tự động sửa lỗi nếu giá trị sai.
        const result = schema.safeParse(paramsObject);

        if (result.success) {
            return result.data as Output;
        } else {
            // ⚠️ Cảnh báo dev nếu URL rác không thể cứu vãn (ít xảy ra nếu schema viết tốt)
            console.warn("[useValidatedSearchParams] Validation Failed:", result.error);
            return defaultsRef.current;
        }
    }, [searchParams, schema]);

    // --------------------------------------------------------------------------
    // 2. [HELPER] TẠO URL SẠCH (CLEAN & ORDER LOGIC)
    // 🛡️ Sử dụng useCallback để "đóng băng" hàm này.
    // --------------------------------------------------------------------------
    const getCleanSearchParams = useCallback((newParams: any) => { // Đổi type Output thành any hoặc Generic cụ thể nếu cần
        const urlSearchParams = new URLSearchParams();
        const keys = Object.keys(newParams);

        // A. Sử dụng keyOrderRef.current thay vì keyOrder trực tiếp
        keys.sort((a, b) => {
            const indexA = keyOrderRef.current.indexOf(a);
            const indexB = keyOrderRef.current.indexOf(b);
            if (indexA !== -1 && indexB !== -1) return indexA - indexB;
            if (indexA !== -1) return -1;
            if (indexB !== -1) return 1;
            return a.localeCompare(b);
        });

        // B. Sử dụng defaultsRef.current
        keys.forEach((key) => {
            const value = newParams[key];
            const defaultValue = (defaultsRef.current as any)[key];

            if (value !== undefined && value !== null && value !== defaultValue) {
                urlSearchParams.set(key, String(value));
            }
        });

        return urlSearchParams;
    }, []); // ✅ Dependency Array rỗng: Hàm này sẽ KHÔNG BAO GIỜ bị tạo lại.

    // --------------------------------------------------------------------------
    // 3. [EFFECT] TỰ ĐỘNG SỬA LỖI (AUTO-CORRECTION / SYNC)
    // Đây là cơ chế "Self-healing" (Tự chữa lành) của hook.
    // --------------------------------------------------------------------------
    useEffect(() => {
        // Tính toán URL "chuẩn" dựa trên dữ liệu đã validate
        const cleanParams = getCleanSearchParams(params);

        // 🔄 So sánh: URL thực tế trên trình duyệt VS URL chuẩn vừa tính.
        // Kịch bản: User nhập tay "?page=abc" -> Zod parse thành {page: 1}.
        // -> cleanParams (rỗng) KHÁC searchParams ("page=abc").
        if (cleanParams.toString() !== searchParams.toString()) {
            // 🛡️ Hành động: Ép URL về giá trị đúng ngay lập tức.
            // replace: true để không lưu lịch sử "URL rác" vào trình duyệt.
            setSearchParams(cleanParams, { replace: true });
        }
    }, [params, searchParams, setSearchParams, getCleanSearchParams]);

    // --------------------------------------------------------------------------
    // 4. [API] HÀM SETTER CHO COMPONENT
    // --------------------------------------------------------------------------
    const setParams = (newParams: Partial<Output>) => {
        // B1: Merge tham số mới vào tham số hiện tại
        const nextParams = { ...params, ...newParams };

        // B2: Tính toán chuỗi URL sạch
        const cleanSearchParams = getCleanSearchParams(nextParams);

        // 📤 B3: Đẩy lên URL -> Kích hoạt Re-render toàn bộ flow
        setSearchParams(cleanSearchParams);
    };

    return [params, setParams] as const;
}