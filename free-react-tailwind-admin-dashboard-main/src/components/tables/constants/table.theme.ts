// src/components/tables/constants/table.theme.ts

/**
 * Cấu hình tập trung cho giao diện Table (Chuẩn E-Commerce)
 */
export const TABLE_THEME = {
    level: {

        /**
           * CẤP 1: KEYWORD (Nội dung chính/Mỏ neo)
           * - Dùng cho: Tên Sản Phẩm.
           * - Đặc điểm: fs 14px, lh 20px, Đậm nhất, Màu tối nhất -> Thu hút mắt nhìn đầu tiên.
           * - 
           */
        keyword: "text-sm leading-5 font-semibold text-slate-900 dark:text-slate-100",

        /**
         * CẤP 2: REGULAR (Nội dung thông thường)
         * - Dùng cho: Thương hiệu, Chất liệu, Ngày tạo, Trạng thái.
         * - Đặc điểm: 14px, Đậm vừa, Màu xám đậm -> Dễ đọc, đồng cấp với Keyword về kích thước nhưng nhẹ hơn về độ đậm.
         */
        regular: "text-sm leading-5 font-medium text-slate-700 dark:text-slate-300",

        /**
         * CẤP 3: SUB (Nội dung phụ/Còn lại)
         * - Dùng cho: Mã Code, Giờ, Label (Thân/Đế), Số lượng biến thể.
         * - Đặc điểm: fs 12px, lh 16px, Mỏng, Màu xám nhạt -> Làm nền bổ trợ.
         */
        sub: "text-xs leading-4 font-normal text-slate-500 dark:text-slate-400",
    },
    spacing: {
        // Padding: 12px trên/dưới, 16px trái/phải -> Tạo độ thoáng vừa đủ nhưng vẫn tiết kiệm diện tích
        cellPadding: "py-3 px-4",
    }
};