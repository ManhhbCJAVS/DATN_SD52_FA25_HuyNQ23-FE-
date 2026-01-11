import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
{/*
     AppSidebar.tsx (Giao diện Menu trái): 
      - Là thành phần hiển thị danh sách menu.
        1. Điều khiển độ rộng (Co giãn Sidebar)
          - Hành vi: Sidebar sẽ có độ rộng 290px khi mở rộng (hoặc trên mobile) và thu nhỏ còn 90px khi ở chế độ collapsed (chỉ hiện icon).
        2. Hiệu ứng trượt trên Mobile (Mobile Drawer)
          - Hành vi: Trên màn hình nhỏ, Sidebar mặc định ẩn hoàn toàn sang bên trái (ngoài màn hình). 
          - Khi bấm mở, nó sẽ trượt vào (slide-in).
        3. Tự động mở rộng khi di chuột (Hover Expand)
          - Hành vi: Khi sidebar đang ở chế độ thu nhỏ (chỉ hiện icon), nếu người dùng đưa chuột vào, nó sẽ tạm thời mở rộng ra để hiện chữ. 
          - Khi chuột rời đi, nó thu lại.
        4.Logic Accordion (Menu đa cấp mượt mà)
          - Hành vi: Khi bấm vào menu cha, menu con trượt xuống từ từ (Animation). 
          - Nó tính toán chiều cao nội dung thật sự để set height chính xác.
        5. Tự động Active menu dựa trên URL
          - Hành vi: Khi người dùng truy cập thẳng vào một đường dẫn con (ví dụ: /basic-tables).
          - Sidebar tự động nhận biết, tô màu xanh mục đó và mở sẵn menu cha chứa nó.
        6. Ẩn/Hiện Text và Mũi tên
          - Hành vi: Các dòng chữ (Tên menu) và mũi tên (Chevron) chỉ được phép hiển thị khi sidebar đang rộng. 
          - Nếu sidebar thu nhỏ, chúng bị ẩn hoàn toàn khỏi DOM để tránh vỡ giao diện.
*/}
// Assume these icons are imported from an icon library
import {
  ChartNoAxesCombined,
  ChevronDownIcon, // UI Elements
  LockKeyhole, // Quản lý đơn hàng (Giỏ hàng)
  Package, // Mũi tên xuống
  PieChart,
  Receipt, // Thống kê / Dashboard
  Store, // Quản lý sản phẩm (Gói hàng)
  TicketPercent, // Giảm giá (Vé/Thẻ giảm giá)
  Users
} from "lucide-react";
import { useSidebar } from "../../contexts/SidebarProvider";


import { BoxCubeIcon, HorizontaLDots } from "@/icons";
import { PATH } from "@/routers/routePaths";

// 1. Helper để trích xuất tất cả string từ object PATH (kể cả lồng nhau)
type ExtractRoutes<T> = T extends string
  ? T // Nếu là string -> lấy
  : T extends (...args: unknown[]) => unknown
  ? never // Nếu là function -> bỏ qua (vì sidebar không dùng hàm dynamic id)
  : T extends object
  ? { [K in keyof T]: ExtractRoutes<T[K]> }[keyof T] // Nếu là object -> đào tiếp
  : never;

// 2. Tạo type AppPath chứa tất cả các đường dẫn hợp lệ
// Kết quả sẽ là Union Type: "/pos" | "/dashboard" | "/products" | ...
type AppPath = ExtractRoutes<typeof PATH>;

// Định nghĩa kiểu dữ liệu cho một mục menu
type NavItem = {
  name: string; // Tên hiển thị trên menu (Ví dụ: "Dashboard")
  icon: React.ReactNode; // Icon hiển thị (Là một component React, ví dụ: <GridIcon />)
  // (Tùy chọn) Đường dẫn khi click vào. Chỉ dùng cho menu cấp 1 không có con.
  // BẮT BUỘC: path phải nằm trong danh sách AppPath
  path?: AppPath;
  // (Tùy chọn) Danh sách menu con cấp 2
  // BẮT BUỘC: path con cũng phải nằm trong AppPath
  subItems?: {
    name: string;
    path: string;
  }[];
};
// (Menu chính)
const navItems: NavItem[] = [
  {
    icon: <ChartNoAxesCombined />, // Icon Dashboard chuẩn
    name: "Thống Kê",
    path: PATH.ADMIN.DASHBOARD,
  },
  {
    icon: <Store />, // Icon cửa hàng
    name: "Bán hàng tại quầy",
    path: PATH.POS, // Point of Sale: Điểm bán hàng (hoặc Quầy thu ngân).
  },
  {
    icon: <Receipt />, // Icon giỏ hàng hoặc ClipboardList
    name: "Quản lý đơn hàng",
    path: "/orders",
  },
  {
    icon: <Package />, // Icon hộp hàng
    name: "Quản lý sản phẩm",
    subItems: [
      { name: "Sản phẩm", path: PATH.PRODUCT.LIST },
      // Bổ sung các thuộc tính sản phẩm.
    ]
  },
  {
    icon: <TicketPercent />, // Icon thẻ giảm giá
    name: "Giảm giá",
    subItems: [
      { name: "Phiếu giảm giá", path: "/form-elements" },
      { name: "Đợt giảm giá", path: "/form-elements2" },
    ],
  },
  {
    name: "Quản lý tài khoản",
    icon: <Users />, // Icon nhóm người dùng
    subItems: [
      { name: "Nhân viên", path: "/form-elements" },
      { name: "Khách hàng", path: "/form-elements2" },
    ],
  },
];
// (Menu phụ)
const othersItems: NavItem[] = [
  {
    icon: <PieChart />,
    name: "Charts",
    subItems: [
      { name: "Line Chart", path: "/line-chart" },
      { name: "Bar Chart", path: "/bar-chart" },
    ],
  },
  {
    icon: <BoxCubeIcon />,
    name: "UI Elements",
    subItems: [
      { name: "Alerts", path: "/alerts" },
      { name: "Avatar", path: "/avatars" },
      { name: "Badge", path: "/badge" },
      { name: "Buttons", path: "/buttons" },
      { name: "Images", path: "/images" },
      { name: "Videos", path: "/videos" },
      { name: "Collapsibles", path: "/collapsibles" },
      { name: "Chips", path: "/chips" },
      { name: "Selects", path: "/selects" },
    ],
  },
  {
    icon: <LockKeyhole />, // Icon ổ khóa cho Auth
    name: "Authentication",
    subItems: [
      { name: "Login", path: PATH.AUTH.LOGIN },
      { name: "Register", path: PATH.AUTH.REGISTER },
    ],
  },
];

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const location = useLocation();

  // 1. STATE QUẢN LÝ MENU CON (DROPDOWN)
  // Biến này lưu object: { type: "main", index: 1 } -> Nghĩa là đang mở menu thứ 2 của nhóm Main
  // Tác dụng: Xác định chính xác menu nào đang mở. (null -> Không có menu nào mở).
  const [openSubmenu, setOpenSubmenu] = useState<{
    type: "main" | "others";
    index: number;
  } | null>(null);

  // 3. STATE QUẢN LÝ CHIỀU CAO (ANIMATION)
  // Lưu chiều cao thật của menu con (VD: 200px) để CSS transition hoạt động mượt mà.
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>(
    {}
  );
  // Ref để "chọc" vào phần tử DOM thật của menu con để đo chiều cao.
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Hàm kiểm tra xem đường dẫn hiện tại có trùng với menu không (để tô màu xanh)
  const isActive = useCallback(
    (path: string) => location.pathname === path,
    [location.pathname] // Hàm này tự chạy lại mỗi khi URL thay đổi
  );

  // --- EFFECT 1: TỰ ĐỘNG MỞ MENU CON KHI VÀO TRANG ---
  // Ví dụ: User gõ thẳng link "/basic-tables" vào trình duyệt.
  // Code này sẽ chạy, tìm xem link đó nằm ở đâu và tự động mở menu cha ra.
  useEffect(() => {
    let submenuMatched = false;
    ["main", "others"].forEach((menuType) => {
      const items = menuType === "main" ? navItems : othersItems;
      items.forEach((nav, index) => {
        if (nav.subItems) {
          // Quét qua từng item trong danh sách
          nav.subItems.forEach((subItem) => {
            // GỌI HÀM isActive: Kiểm tra xem path của menu con này có trùng URL hiện tại không?
            if (isActive(subItem.path)) {
              setOpenSubmenu({
                type: menuType as "main" | "others",
                index,
              });
              submenuMatched = true;
            }
          });
        }
      });
    });
    // Nếu không khớp cái nào (VD: về trang Home), đóng hết submenu
    if (!submenuMatched) {
      setOpenSubmenu(null);
    }
  }, [location, isActive]);

  // --- EFFECT 2: TÍNH TOÁN CHIỀU CAO THỰC TẾ ---
  // Khi openSubmenu thay đổi, đo chiều cao nội dung bên trong (scrollHeight)
  useEffect(() => {
    if (openSubmenu !== null) {
      const key = `${openSubmenu.type}-${openSubmenu.index}`;
      if (subMenuRefs.current[key]) {
        setSubMenuHeight((prevHeights) => ({
          ...prevHeights,
          // scrollHeight là chiều cao thật của phần tử kể cả khi nó bị ẩn
          [key]: subMenuRefs.current[key]?.scrollHeight || 0,
        }));
      }
    }
  }, [openSubmenu]);

  // Hàm xử lý khi bấm vào menu cha
  const handleSubmenuToggle = (index: number, menuType: "main" | "others") => {
    setOpenSubmenu((prevOpenSubmenu) => {
      // Nếu bấm vào cái đang mở -> Đóng lại (trả về null)
      if (
        prevOpenSubmenu &&
        prevOpenSubmenu.type === menuType &&
        prevOpenSubmenu.index === index
      ) {
        return null;
      }
      // Nếu bấm cái khác -> Mở cái mới
      return { type: menuType, index };
    });
  };

  // --- HÀM RENDER MENU (DÙNG CHUNG CHO CẢ 2 NHÓM MAIN VÀ OTHERS) ---
  const renderMenuItems = (items: NavItem[], menuType: "main" | "others") => (
    <ul className="flex flex-col gap-4">
      {items.map((nav, index) => (
        <li key={nav.name}>
          {/* --- TRƯỜNG HỢP A: CÓ MENU CON (SUBITEMS) --- */}
          {nav.subItems ? (
            <button
              onClick={() => handleSubmenuToggle(index, menuType)}
              className={`menu-item group ${openSubmenu?.type === menuType && openSubmenu?.index === index
                ? "menu-item-active"
                : "menu-item-inactive"
                } cursor-pointer ${!isExpanded && !isHovered
                  ? "lg:justify-center"
                  : "lg:justify-start"
                }`}
            >
              <span
                className={`menu-item-icon-size  ${openSubmenu?.type === menuType && openSubmenu?.index === index
                  ? "menu-item-icon-active"
                  : "menu-item-icon-inactive"
                  }`}
              >
                {nav.icon} {/* React sẽ vẽ SVG vào vị trí này */}
              </span>
              {/* 
                2. Ẩn/Hiện chữ menu (nav.name)
                Chỉ hiện chữ khi Sidebar đang mở rộng. 
               */}
              {(isExpanded || isHovered || isMobileOpen) && (
                <span className="menu-item-text">{nav.name}</span>
              )}
              {(isExpanded || isHovered || isMobileOpen) && (
                <ChevronDownIcon
                  className={`ml-auto w-5 h-5 transition-transform duration-200 ${openSubmenu?.type === menuType &&
                    openSubmenu?.index === index
                    ? "rotate-180 text-brand-500"
                    : ""
                    }`}
                />
              )}
            </button>
          ) : (
            // --- TRƯỜNG HỢP B: KHÔNG CÓ MENU CON (LINK THƯỜNG) ---
            nav.path && (
              <Link
                to={nav.path}
                className={`menu-item group ${isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"
                  }`}
              >
                <span
                  className={`menu-item-icon-size ${isActive(nav.path)
                    ? "menu-item-icon-active"
                    : "menu-item-icon-inactive"
                    }`}
                >
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className="menu-item-text">{nav.name}</span>
                )}
              </Link>
            )
          )}
          {/* --- PHẦN RENDER DANH SÁCH CON (DROPDOWN) --- */}
          {nav.subItems && (isExpanded || isHovered || isMobileOpen) && (
            <div
              ref={(el) => {
                subMenuRefs.current[`${menuType}-${index}`] = el;
              }}
              className="overflow-hidden transition-all duration-300"
              style={{
                height:
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? `${subMenuHeight[`${menuType}-${index}`]}px`
                    : "0px",
              }}
            >
              <ul className="mt-2 space-y-1 ml-9">
                {/* Duyệt qua danh sách menu con */}
                {nav.subItems.map((subItem) => (
                  <li key={subItem.name}>
                    {/* COMPONENT <Link>: 
                    - Đây là thành phần của React Router.
                    - Prop 'to': Nhận giá trị 'path' (VD: "/basic-tables").
                    - Hành vi: Khi click, nó đổi URL trình duyệt sang giá trị này mà KHÔNG tải lại trang.
                  */}
                    <Link
                      to={subItem.path}
                      className={`menu-dropdown-item 
                        // Gọi lại hàm isActive(subItem.path)
                        // Nếu trả về true -> Thêm class 'active' (đổi màu chữ thành xanh/đậm)
                        // Nếu trả về false -> Thêm class 'inactive' (màu xám bình thường)
                        ${isActive(subItem.path)
                          ? "menu-dropdown-item-active"
                          : "menu-dropdown-item-inactive"
                        }`}
                    >
                      {subItem.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    // 1. Điều chỉnh độ rộng khung
    <aside
      /* 🔴 Sidebar: Màu Hồng (!bg-pink-200) : xác định phạm vi: sau xóa sau.*/
      className={`!bg-pink-200 fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
        ${isExpanded || isMobileOpen
          ? "w-[290px]"
          : isHovered
            ? "w-[290px]"
            : "w-[90px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`py-8 flex ${!isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
          }`}
      >
        <Link to="/">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              <img
                className="dark:hidden"
                src="/images/logo/logo.svg"
                alt="Logo"
                width={150}
                height={40}
              />
              <img
                className="hidden dark:block"
                src="/images/logo/logo-dark.svg"
                alt="Logo"
                width={150}
                height={40}
              />
            </>
          ) : (
            <img
              src="/images/logo/logo-icon.svg"
              alt="Logo"
              width={32}
              height={32}
            />
          )}
        </Link>
      </div>
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${!isExpanded && !isHovered
                  ? "lg:justify-center"
                  : "justify-start"
                  }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Menu"
                ) : (
                  <HorizontaLDots className="size-6" />
                )}
              </h2>
              {renderMenuItems(navItems, "main")}
            </div>
            <div className="">
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${!isExpanded && !isHovered
                  ? "lg:justify-center"
                  : "justify-start"
                  }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Others"
                ) : (
                  <HorizontaLDots />
                )}
              </h2>
              {renderMenuItems(othersItems, "others")}
            </div>
          </div>
        </nav>

      </div>
    </aside>
  );
};

export default AppSidebar;
