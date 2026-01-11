import { createContext, useContext, useEffect, useState } from "react";

type SidebarContextType = {
  isExpanded: boolean;       // Trạng thái mở rộng (Desktop: to/nhỏ)
  isMobileOpen: boolean;     // Trạng thái mở menu (Mobile: hiện/ẩn)
  isHovered: boolean;        // Trạng thái chuột đang đè lên sidebar
  activeItem: string | null; // Mục menu đang được chọn (để highlight)
  openSubmenu: string | null;// Menu con nào đang mở (accordion)
  toggleSidebar: () => void; // Hàm đảo ngược trạng thái isExpanded
  toggleMobileSidebar: () => void; // Hàm đảo ngược trạng thái isMobileOpen
  setIsHovered: (isHovered: boolean) => void; // Hàm set trạng thái hover
  setActiveItem: (item: string | null) => void; // Hàm set mục active
  toggleSubmenu: (item: string) => void; // Hàm đóng/mở menu con
};
{/* 
  SidebarProvider.tsx (Bộ não/Trạm điều khiển):
    - Đây là nơi chứa toàn bộ "sự thật" (source of truth). Về trạng thái của thanh menu: 
      + (đang mở hay đóng, đang ở mobile hay desktop, user có đang di chuột vào không...).
    - Nó cung cấp các hàm để thay đổi trạng thái này (như toggleSidebar).
*/}
const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

// 3. Custom Hook: useSidebar
// Mục đích: Để các component con (Header, Sidebar) gọi dùng cho gọn.
// Thay vì viết useContext(SidebarContext), chỉ cần viết useSidebar().
export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
};

// Component Provider
// Đây là component sẽ bao bọc toàn bộ ứng dụng (trong AppLayout)
export const SidebarProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  {/* isExpanded: 
    - Dùng cho Desktop. true = Sidebar rộng (hiện chữ), false = Sidebar hẹp (chỉ icon).
    (AppLayout): 
      - Quyết định nội dung chính (phần bên phải: AppHeader & Outlet) bị đẩy sang bao nhiêu pixel.
      - Sidebar rộng: => đẩy AppHeader & Outlet: sang bên : thông qua margin-left: 290px
      - Ý nghĩa: Giúp giao diện không bị Sidebar che khuất khi Sidebar to ra.
    (AppSidebar):
      - quyết định độ rộng của thanh menu và việc có hiện chữ hay không. Gồm: 
        + Điều chỉnh độ rộng khung
        + Ẩn/Hiện chữ menu (nav.name). Chỉ hiện chữ khi Sidebar đang mở.
  */}
  const [isExpanded, setIsExpanded] = useState(true);

  {/* 
    isMobileOpen: 
    - Dùng cho Mobile. true = Sidebar trượt ra đè lên nội dung, false = Ẩn đi.
    - Kiểm soát việc Sidebar có trượt ra đè lên màn hình điện thoại hay không. 
    - Được dùng ở: AppHeader.tsx, AppSidebar.tsx và AppLayout.tsx.
    (AppHeader): 
      - Quyết định icon của nút Hamburger là hình "3 gạch" hay hình "Dấu X".
    (AppSidebar): 
      - Điều khiển hiệu ứng trượt (Slide-in / Slide-out).
  */ }
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  {/* isMobile: Tự động phát hiện xem màn hình hiện tại có nhỏ hơn 768px hay không. */ }
  const [isMobile, setIsMobile] = useState(false);

  {/* isHovered: Trạng thái phụ, giúp sidebar tự mở rộng tạm thời khi user di chuột vào lúc nó đang thu nhỏ. */ }
  // 4. Quản lý trạng thái di chuột (Hover)
  const [isHovered, setIsHovered] = useState(false);
  {/* Quản lý menu đang active và submenu đang mở */ }
  // 5. Quản lý mục nào đang được chọn (Active)
  // Lưu ID hoặc tên của mục menu đang được người dùng chọn.
  // (ví dụ: "dashboard") hoặc null (chưa chọn gì).
  const [activeItem, setActiveItem] = useState<string | null>(null);
  // 6. Quản lý menu con nào đang mở
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  {/* LOGIC TỰ ĐỘNG PHÁT HIỆN KÍCH THƯỚC MÀN HÌNH */ }
  useEffect(() => {
    const handleResize = () => {
      // Nếu màn hình < 768px thì coi là Mobile
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);

      // UX: Nếu người dùng kéo to màn hình ra (từ mobile -> desktop),
      // thì nên tự động đóng cái menu mobile lại cho gọn.
      if (!mobile) {
        setIsMobileOpen(false);
      }
    };
    // Chạy 1 lần ngay khi load trang
    handleResize();
    // Lắng nghe sự kiện resize của trình duyệt
    window.addEventListener("resize", handleResize);

    // Cleanup function: Gỡ bỏ lắng nghe khi component bị hủy (tránh rò rỉ bộ nhớ)
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  {/* CÁC HÀM HÀNH ĐỘNG (ACTIONS) */ }
  const toggleSidebar = () => {
    // Đảo ngược trạng thái: Đang to -> nhỏ, Đang nhỏ -> to
    setIsExpanded((prev) => !prev);
  };

  const toggleMobileSidebar = () => {
    // Đảo ngược trạng thái mobile: Đang hiện -> ẩn, Đang ẩn -> hiện
    setIsMobileOpen((prev) => !prev);
  };

  const toggleSubmenu = (item: string) => {
    // Logic Accordion: điều khiển trạng thái mở / đóng của submenu (hoặc accordion).
    // Nếu bấm vào cái đang mở -> Đóng lại (null)
    // Nếu bấm vào cái khác -> Mở cái đó ra
    setOpenSubmenu((prev) => (prev === item ? null : item));
  };

  return (
    <SidebarContext.Provider
      value={{
        isExpanded: isMobile ? false : isExpanded,
        isMobileOpen,
        isHovered,
        activeItem,
        openSubmenu,
        toggleSidebar,
        toggleMobileSidebar,
        setIsHovered,
        setActiveItem,
        toggleSubmenu,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
};
