// React: hiểu các file code (.ts, .tsx, .js). => .svg => báo lỗi đỏ lòm: "Tôi không biết module này là gì!".
// Dòng này bảo TS: "Hễ thấy import nào có đuôi .svg?react thì đừng báo lỗi nhé"
declare module "*.svg?react" {
  import React = require("react");

  // Bảo: "File svg đó sẽ được biến hình thành một React Component".
  // Nhờ dòng này, bạn mới có thể viết <Icon /> giống như <div></div>
  export const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  // Dòng này cho phép import đường dẫn string (ít dùng trong case này)
  const src: string;
  export default src;
}
// => svg.d.ts : Giúp biến ảnh tĩnh (image.svg) thành code động (<Icon />).

{/*
    Quy trình "tạo ra" Icon để dùng trong AppSidebar: 
      Bước 1: Chuẩn bị file SVG (Nguyên liệu)
        - Cần có file hình ảnh dạng .svg nằm trong thư mục (ví dụ: src/icons/).
      Bước 2: Đăng ký trong index.ts (Trung gian phân phối)
        - File index.ts đóng vai trò là "Cổng xuất khẩu". 
        - Nó gom tất cả file rời rạc lại và biến chúng thành Component.
      Bước 3: Sử dụng trong AppSidebar.tsx (Người tiêu dùng)
*/}