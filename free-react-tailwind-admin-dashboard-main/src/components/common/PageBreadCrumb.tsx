import { ROLES } from "@/constants/roles";
import { useAuthStore } from "@/features/auth/stores/auth.store";
import { PATH } from "@/routers/routePaths";
import { ChartNoAxesCombined, ChevronRight, Store } from "lucide-react";
import { memo } from "react";
import { Link } from "react-router";
/* PageBreadcrumb.tsx (Thanh điều hướng phân cấp) 
    - Là component hiển thị đường dẫn hiện tại của người dùng (Ví dụ: Home / Dashboard / Line Chart).

    - Vị trí hiện tại: trong cấu trúc nội dung (Trang chủ > Sản phẩm > Tên SP)
    - Hỗ trợ điều hướng nhanh <=> ko cần "Back" hoặc mở menu.

    - Dựa vào role 
      + ADMIN -> BreadCrumb đầu => Dashboard
      + EMPLOYEE -> BreadCrumb đầu => POS (point of sale)
*/

// 1. Định nghĩa kiểu dữ liệu cho từng mắt xích
export interface BreadcrumbItem {
  label: string;  // Tên hiển thị (VD: "Quản lý sản phẩm")
  path?: string;  // Đường dẫn (VD: "/products"). Nếu không có -> Không click được.
}

// 2. Props nhận vào: Cần cả Tên Trang (cho bên trái) và Danh sách (cho bên phải)
interface BreadcrumbProps {
  pageTitle: string;       // Tiêu đề to bên trái
  items?: BreadcrumbItem[]; // Danh sách đường dẫn bên phải (Optional)
}

const PageBreadcrumb: React.FC<BreadcrumbProps> = ({ pageTitle, items }) => {
  console.log("re-render: PageBreadcrumb: Thanh điều hướng phân cấp ");
  const user = useAuthStore.getState().user;

  // Cấu hình mặc định cho nút Gốc (Mặc định cho ADMIN là Dashboard)
  let rootNode: { label: string; path: string; icon: React.ReactNode } = {
    label: "Dashboard",
    path: PATH.ADMIN.DASHBOARD,
    icon: <ChartNoAxesCombined size={20} />,
  };

  // Logic kiểm tra Role: Nếu là EMPLOYEE -> Đổi nút gốc thành POS
  if (user?.role === ROLES.EMPLOYEE) {
    rootNode = {
      label: "POS", // Point of Sale
      path: PATH.POS,
      icon: <Store />,
    };
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">

      {/* BÊN TRÁI: TITLE THAY ĐỔI THEO TỪNG PAGE */}
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">
        {pageTitle}
      </h2>

      {/* BÊN PHẢI: DÂY CHUYỀN BREADCRUMB */}
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-2">

          {/* A. NÚT GỐC (Thay đổi linh hoạt theo Role) */}
          {/* CẤP 1: ROOT (Dashboard hoặc POS) */}
          <li>
            <Link
              to={rootNode.path}
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand-500 dark:text-gray-400 dark:hover:text-brand-500 transition-colors"
            >
              {rootNode.icon}
              <span className="hidden sm:inline">{rootNode.label}</span>
            </Link>
          </li>

          {/* B. CÁC MẮT XÍCH CON (Items truyền vào) */}
          {/* CÁC CẤP TIẾP THEO (Dynamic) */}
          {items && items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <li key={index} className="flex items-center gap-2">
                <ChevronRight className="size-4 text-gray-400" />

                {isLast ? (
                  // Cấp cuối cùng (Không click được)
                  <span
                    className="text-sm font-medium text-gray-800 dark:text-white/90"
                    aria-current="page"
                  >
                    {item.label}
                  </span>
                ) : (
                  // Các cấp giữa (Click được để quay lại)
                  <Link
                    to={item.path || "#"}
                    className="text-sm text-gray-500 hover:text-brand-500 dark:text-gray-400 dark:hover:text-brand-500 transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}

          {/* C. Fallback: Nếu không truyền items thì hiện Title vào Breadcrumb */}
          {!items && (
            <li className="flex items-center gap-2">
              <ChevronRight className="size-4 text-gray-400" />
              <span className="text-sm font-medium text-gray-800 dark:text-white/90">
                {pageTitle}
              </span>
            </li>
          )}
        </ol>
      </nav>
    </div>
  );
};

// 2. Bọc memo
export default memo(PageBreadcrumb);
