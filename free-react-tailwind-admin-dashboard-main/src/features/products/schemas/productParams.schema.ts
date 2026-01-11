import { z } from "zod";

/**
 * ============================================================================
 * 📜 SCHEMA: Product URL Parameters Contract
 * ============================================================================
 * * 🎯 MỤC ĐÍCH:
 * - Định nghĩa "Luật lệ" (Validation Rules) cho các tham số trên URL.
 * - Đóng vai trò là lớp bảo vệ đầu tiên (Layer 1 Validation).
 * * ⚙️ CƠ CHẾ ZOD:
 * - `z.coerce`: Tự động ép kiểu (VD: URL string "10" -> number 10).
 * - `.catch(val)`: Fallback thông minh. Nếu validate lỗi, thay vì crash app, 
 * nó trả về giá trị `val`. Đây là chìa khóa của tính năng "Auto-correction".
 * * ============================================================================
 */

// [CONFIG] Whitelist các size cho phép
const ALLOWED_PAGE_SIZES = [10, 20, 50, 100] as const;
// [CONFIG] Hard limit để bảo vệ Backend khỏi Integer Overflow hoặc DDOS
const MAX_PAGE_LIMIT = 5000;

export const productParamsSchema = z.object({
    // 1. Validate Page (Trang hiện tại)
    page: z.coerce
        .number()            // 📥 Ép kiểu
        .int()               // Phải là số nguyên
        .min(1)              // Tối thiểu 1
        .max(MAX_PAGE_LIMIT) // Tối đa 5000 (Chặn user nhập 99999999)
        .catch(1)            // 🛡️ [AUTO-FIX]: Nhập sai/lỗi -> Về 1
        .default(1),         // Mặc định là 1

    // 2. Validate Size (Số bản ghi/trang)
    size: z.coerce
        .number()
        .int()
        .refine((val) => (ALLOWED_PAGE_SIZES as readonly number[]).includes(val), {
            message: "Size must be one of [10, 20, 50, 100]"
        })
        .catch(10)           // 🛡️ [AUTO-FIX]: Nhập size lạ (vd 21) -> Về 10
        .default(10),

    // 3. Các filter khác
    q: z.string().optional().catch(""), // Search text, lỗi -> rỗng

    status: z.enum(["active", "inactive", "all"]).catch("all").optional()
});

// ⚡ Type Inference: Tự động tạo kiểu TS từ Schema
export type ProductParamsType = z.infer<typeof productParamsSchema>;