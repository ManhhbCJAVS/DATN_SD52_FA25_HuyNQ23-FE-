import { useFlashMessage } from "@/hooks/useFlashMessage";
import { useEffect } from "react";
import { Outlet } from "react-router";
import { SidebarProvider, useSidebar } from "../../contexts/SidebarProvider";
import Backdrop from "../Backdrop";
import AppHeader from "./AppHeader";
import AppSidebar from "./AppSidebar";

const LayoutContent: React.FC = () => {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();
  return (
    <div className="min-h-screen xl:flex">
      {/* 1. KHU VỰC SIDEBAR & BACKDROP */}
      <div>
        {/* 
        Sidebar Navigation (Menu):
          - Thanh điều hướng bên trái.
          - Có khả năng mở rộng/thu gọn (Expand/Collapse) và hiển thị menu đa cấp.
        */}
        <AppSidebar />
        {/* Backdrop: Lớp phủ mờ đen khi mở menu trên điện thoại */}
        <Backdrop />
      </div>

      {/* 2. KHU VỰC NỘI DUNG CHÍNH (HEADER + PAGE CONTENT) */}
      <div
        // Logic CSS quan trọng:
        // - lg:ml-[290px]: Khi sidebar mở rộng hoặc hover -> Đẩy nội dung sang phải 290px
        // - lg:ml-[90px]: Khi sidebar thu gọn -> Đẩy sang 90px (để chừa chỗ cho icon)
        // - ml-0: Trên mobile thì không đẩy (sidebar đè lên trên)
        className={`flex-1 transition-all duration-300 ease-in-out 
          ${isExpanded || isHovered ? "lg:ml-[290px]" : "lg:ml-[90px]"
          } ${isMobileOpen ? "ml-0" : ""}`}
      >
        {/* 
        Header Navigation : 
          - Thanh công cụ bên trên, bao gồm: 
            + chứa nút toggle sidebar (mơ rộng/thu gọn) (Collapse/Expand)
            + tìm kiếm, và thông tin user.
            + thay đổi sáng/tối.
        */}
        <AppHeader />
        {/* Container giới hạn độ rộng nội dung (max-w) */}
        {/*  🟢 Outlet (Nội dung chính): Màu Xanh lá (!bg-green-200)  */}
        <div className="!bg-green-200 p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6">
          {/* Outlet: Nơi React Router render các trang con (Dashboard, Profile, v.v.) */}
          <Outlet />
        </div>
      </div>
    </div>
  );
};

{/* 
  AppLayout.tsx: 
    - Nhiệm vụ chính:
      1. Kích hoạt hook useFlashMessage
      2. Cung cấp Context: 
        + Bao bọc AppLayout bằng SidebarProvider.
        + Để AppSidebar và AppHeader có thể giao tiếp với nhau (đóng/mở menu).
      3. Quản lý Layout: 
        - Chia màn hình thành 2 phần: 
          + Sidebar cố định và Main Content co giãn (margin-left thay đổi).
*/}
const AppLayout: React.FC = () => {
  // 2. Kích hoạt hook tại đây (Hoặc bên trong LayoutContent đều được)
  // Hook này không trả về UI, nó chỉ thực hiện logic (useEffect)
  useFlashMessage();
  // --- LOGIC XỬ LÝ VỊ TRÍ TOAST ---
  useEffect(() => {
    // 1. Khi vào Dashboard: Set biến --toast-top thành 90px (Nằm dưới Header)
    document.documentElement.style.setProperty("--toast-top", "90px");

    // 2. Khi rời Dashboard (Unmount): Xóa biến này đi => Về mặc định 20px (cho Login)
    return () => {
      document.documentElement.style.removeProperty("--toast-top");
    };
  }, []);

  return (
    <SidebarProvider>
      <LayoutContent />
    </SidebarProvider>
  );
};

export default AppLayout;
