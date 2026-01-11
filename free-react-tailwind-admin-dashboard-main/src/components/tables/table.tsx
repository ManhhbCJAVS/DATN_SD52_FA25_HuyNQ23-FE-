// src/components/ui/table.tsx
import { cn } from "@/lib/utils"
import * as React from "react"

/**
 * =========================================================================
 * 🎨 Thành phần nguyên tử : ATOMIC TABLE COMPONENTS (SHADCN/UI) 
 * =========================================================================
 *
 * MỤC ĐÍCH:
 *  Nó bọc các thẻ HTML gốc (<table>, <tr>, <td>...) vào trong các React Component
 *      và gắn sẵn các class Tailwind CSS chuẩn mực để bạn không phải viết đi viết lại CSS ở mọi nơi.
 * 
 * CẤU TRÚC:
 * Các component này bọc (wrap) các thẻ HTML chuẩn (table, tr, td...) 
 * và thêm sẵn các class Tailwind CSS để đảm bảo UX/UI nhất quán.
 *
 * SỬ DỤNG:
 * Thường được dùng kết hợp với thư viện logic như @tanstack/react-table
 * trong component `DataTable`.
 */

/**
 * Container chính của bảng.
 * - `w-full`: Luôn chiếm hết chiều rộng.
 * - `overflow-auto`: Tự động hiện thanh cuộn ngang nếu bảng quá rộng (Responsive Wrapper).
 */
// [SỬA] Đã xóa thẻ div bao ngoài (wrapper).
// Lý do: Để component DataTable có thể tự kiểm soát vùng cuộn (scroll scope)
// cho riêng phần Body mà không bị component con này ép cuộn toàn bộ.
const Table = React.forwardRef<HTMLTableElement, React.HTMLAttributes<HTMLTableElement>>(({ className, ...props }, ref) => (
    <table
        ref={ref}
        className={cn("w-full caption-bottom text-sm table-fixed", className)}
        {...props}
    />
))
Table.displayName = "Table"

/**
 * Phần đầu bảng (<thead>).
 * - `[&_tr]:border-b`: Kẻ đường viền dưới cho mọi dòng nằm trong header.
 */
const TableHeader = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(({ className, ...props }, ref) => (
    <thead ref={ref} className={cn("[&_tr]:border-b", className)} {...props} />
))
TableHeader.displayName = "TableHeader"

/**
 * Phần thân bảng (<tbody>).
 * - `[&_tr:last-child]:border-0`: Bỏ đường viền của dòng cuối cùng để nhìn thoáng hơn.
 */
const TableBody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(({ className, ...props }, ref) => (
    <tbody ref={ref} className={cn("[&_tr:last-child]:border-0", className)} {...props} />
))
TableBody.displayName = "TableBody"

/**
 * Chân bảng (<tfoot>).
 * - Thường dùng để tính tổng.
 * - Có màu nền bg-muted/50 (xám nhạt) để phân biệt với thân bảng.
 */
const TableFooter = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(({ className, ...props }, ref) => (
    <tfoot ref={ref} className={cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className)} {...props} />
))
TableFooter.displayName = "TableFooter"

/**
 * Dòng của bảng (<tr>).
 * - `transition-colors`: Hiệu ứng chuyển màu mượt mà.
 * - `hover:bg-muted/50`: (Row Highlight) Đổi màu nền khi di chuột vào.
 * - `data-[state=selected]:bg-muted`: (Row Selection) Giữ màu nền xám khi dòng được chọn (bởi checkbox).
 */
const TableRow = React.forwardRef<HTMLTableRowElement, React.HTMLAttributes<HTMLTableRowElement>>(({ className, ...props }, ref) => (
    <tr
        ref={ref}
        className={cn(
            "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
            className
        )}
        {...props}
    />
))
TableRow.displayName = "TableRow"


/**
 * Ô tiêu đề (<th>).
 * - Dùng trong TableHeader.
 * - `h-12`: Chiều cao cố định 48px.
 * - `text-muted-foreground`: Màu chữ xám nhẹ, không đen tuyền.
 * - `font-medium`: Chữ đậm vừa phải.
 */
const TableHead = React.forwardRef<HTMLTableCellElement, React.ThHTMLAttributes<HTMLTableCellElement>>(({ className, ...props }, ref) => (
    <th
        ref={ref}
        className={cn(
            "h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
            className
        )}
        {...props}
    />
))
TableHead.displayName = "TableHead"

/**
 * Ô dữ liệu (<td>).
 * - Dùng trong TableBody.
 * - `p-4`: Padding 16px tạo độ thoáng.
 * - `align-middle`: Căn giữa theo chiều dọc.
 */
const TableCell = React.forwardRef<HTMLTableCellElement, React.TdHTMLAttributes<HTMLTableCellElement>>(({ className, ...props }, ref) => (
    <td
        ref={ref}
        className={cn("p-4 align-middle [&:has([role=checkbox])]:pr-0", className)}
        {...props}
    />
))
TableCell.displayName = "TableCell"

/**
 * Chú thích bảng (<caption>).
 * - Thường nằm dưới cùng, chữ nhỏ màu xám.
 */
const TableCaption = React.forwardRef<HTMLTableCaptionElement, React.HTMLAttributes<HTMLTableCaptionElement>>(({ className, ...props }, ref) => (
    <caption ref={ref} className={cn("mt-4 text-sm text-muted-foreground", className)} {...props} />
))
TableCaption.displayName = "TableCaption"

export {
    Table, TableBody, TableCaption, TableCell, TableFooter,
    TableHead, TableHeader, TableRow
}

