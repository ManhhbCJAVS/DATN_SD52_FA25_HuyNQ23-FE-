// src/lib/utils.ts

/**
 * Thư viện clsx: Giúp giải quyết vấn đề: "Logic Điều Kiện" cho class 
 *      + Thay vì: VD: className={`p-4 rounded ${isLoading ? 'bg-gray-500' : 'bg-blue-500'}`}
 *          => template string và toán tử 3 ngôi, rất rối mắt.
 *      + Thì: className={clsx("p-4 rounded", isLoading && "bg-gray-500", !isLoading && "bg-blue-500")}
 *          
 * Thư viện tailwind-merge: Giúp giải quyết "Xung Đột Class" Tailwind 
 *      Vấn đề: 
 *          + Dù bạn có viết className="p-4 p-2" thì: trình duyệt KHÔNG ưu tiên class nằm cuối trong chuỗi HTML.
 *          + Trình duyệt ưu tiên class được định nghĩa cuối cùng trong file CSS (index.css, tailwind.css,...).
 * 
            Bạn đang nghĩ rằng: <div class="bg-red-500 bg-blue-500"> -> Sẽ ra màu xanh (Blue) vì bg-blue-500 viết sau. 
            
            Ví dụ:
            <div class="bg-red-500 bg-blue-500"> -> Sẽ ra màu xanh (Blue) vì bg-blue-500 viết sau.
 *            Thực tế: Kết quả phụ thuộc vào việc trong file style.css của Tailwind, class nào được viết bên dưới class nào.
 *              style.css
 *              .bg-blue-500 { background-color: blue; }  -> VẪN RA MÀU ĐỎ 🔴
 *              .bg-red-500  { background-color: red; } /* Red nằm dưới -> RA MÀU ĐỎ 🔴
 *          => Vì .bg-red-500 nằm dưới trong file CSS gốc, nên nó chiến thắng (Source Order)
 */
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Hàm tiện ích `cn` (classnames)
 * ---
 * @overview
 * Hàm này nhận vào vô số tham số (chuỗi, object, mảng...) chứa các class CSS.
 * Nó sẽ:
 * 1. Dùng `clsx` để lọc các class rác (false, null, undefined) và gộp lại.
 * 2. Dùng `twMerge` để loại bỏ các class Tailwind bị trùng lặp (ưu tiên class sau cùng).
 * * @example
 * cn("bg-red-500", isError && "text-white", "p-4 p-2") 
 * // Kết quả: "bg-red-500 text-white p-2" (p-2 thắng p-4 nhờ twMerge)
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}