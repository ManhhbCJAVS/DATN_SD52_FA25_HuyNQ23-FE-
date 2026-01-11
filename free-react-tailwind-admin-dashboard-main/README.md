## Admin React - Free React Tailwind Admin Dashboard Template
Admin là một mẫu giao diện (template) bảng điều khiển quản trị (admin dashboard) mã nguồn mở và miễn phí, được xây dựng trên nền tảng React và Tailwind CSS

## Overview
Dự án được xây dựng dựa trên bộ công nghệ (Tech Stack) hiện đại nhất 2025:

   1. Core & Build Tool
      ⚛️ React 19: Thư viện UI số 1 thế giới. Tận dụng các tính năng mới nhất (Actions, useOptimistic, Compiler) để tối ưu hóa việc render và xử lý logic phía client.

      📘 TypeScript 5.7.x: Phiên bản mới nhất với khả năng định kiểu (Static Typing) chặt chẽ, giúp code an toàn, thông minh và dễ dàng bảo trì (Maintainable) ở quy mô lớn.

      ⚡ Vite 6.1.0: Build tool thế hệ mới sử dụng Rollup và esbuild. Hỗ trợ khởi động server ngay lập tức và phản hồi thay đổi (HMR) siêu tốc (<100ms).
   
   2. UI & Styling (Giao diện)
      🌊 Tailwind CSS v4 ("^4.0.8"): Engine CSS mới (Rust-based) cực nhanh. Cho phép xây dựng giao diện tùy biến (Custom UI) tốc độ cao theo tư duy Utility-first mà không cần file CSS cồng kềnh.

      🧱 shadcn/ui: Bộ sưu tập các thành phần giao diện (Components) cao cấp, dễ tiếp cận (Accessible) và tùy biến linh hoạt. Được xây dựng trên nền tảng Radix UI và Tailwind CSS.

      🎨 Lucide React "lucide-react": "^0.562.0": Bộ icon chuẩn mực, nhẹ và đồng bộ hoàn hảo với shadcn/ui.

      🧩 Radix UI Primitives (Headless Components):
         - `@radix-ui/react-tooltip` "^1.2.8" : Hiển thị chú thích khi hover. Dùng cho `CopyableCell` trong bảng.
         - `@radix-ui/react-dropdown-menu`: "^2.1.16": Quản lý menu thả xuống.
           + Mục đích: Xử lý logic đóng/mở, focus, phím tắt cho các menu ngữ cảnh.
           + Sử dụng tại: Header của bảng (nút Sort/Hide columns) và Row Actions.
         - `@radix-ui/react-slot`: "^1.2.4": Tiện ích hỗ trợ Composition (Gộp component).
            + Mục đích: Cho phép truyền props và event handler xuống phần tử con (Child) mà không sinh ra thẻ div thừa (Pattern `asChild`).
            + Sử dụng tại: Component `Button` (để biến Button thành thẻ `a` khi cần link) và `TooltipTrigger`.
      
      📊 @tanstack/react-table: "^8.21.3" (Headless Table)
         - Là "bộ não" xử lý logic cho bảng dữ liệu phức tạp nhưng không áp đặt giao diện.
         - Tính năng: Quản lý Sorting (Sắp xếp), Filtering (Lọc), Pagination (Phân trang), Row Selection (Chọn hàng) và Visibility (Ẩn/hiện cột).
         - Sử dụng tại: `src/components/data-table/data-table.tsx` và các tính năng quản lý danh sách (Product, Order...).
   
   3. State Management & Data Fetching (Quản lý dữ liệu)
      📡 TanStack Query (React Query) "^5.90.12" : Giải pháp tiêu chuẩn để quản lý Server State. Tự động hóa việc Caching, cập nhật dữ liệu nền (Background updates) và xử lý trạng thái loading/error, loại bỏ sự phức tạp của useEffect.

      🐻 Zustand "^5.0.9" : Thư viện quản lý Global State phía Client cực nhẹ (small bundle size), cú pháp đơn giản (Hooks-based) và không cần boilerplate phức tạp như Redux.
   
   4. Forms & Validation (Xử lý biểu mẫu)
      📋 "react-hook-form": "^7.68.0" : Quản lý Form hiệu năng cao, giảm thiểu số lần re-render không cần thiết.

      🛡️ Zod "^4.2.1": Thư viện khai báo và xác thực dữ liệu (Schema Validation) ưu tiên TypeScript. 
         - Giúp định nghĩa các quy tắc kiểm tra dữ liệu chặt chẽ (như email, độ dài password, kiểu dữ liệu) và tự động suy diễn kiểu (Type Inference).
         - Kết hợp với `@hookform/resolvers` để tích hợp liền mạch vào React Hook Form, giúp tách biệt hoàn toàn logic xác thực khỏi giao diện (UI).

   5. UX Enhancement (Tiện ích)
      🍞 react-hot-toast: Hệ thống thông báo (Notification) dạng Toast nhẹ nhàng, đẹp mắt, dễ dàng tùy chỉnh và animation mượt mà.
      
      🔢 react-number-format: Hỗ trợ định dạng tiền tệ, phần trăm, số điện thoại và thẻ tín dụng theo thời gian thực (Real-time formatting), giúp dữ liệu đầu vào chuẩn xác ngay từ phía người dùng.

   6. Development Environment (Môi trường phát triển) 
      🔒 vite-plugin-mkcert: "^1.17.9": Giải pháp tự động hóa cấu hình HTTPS (SSL) cho môi trường Local (Zero-config).
         Hỗ trợ chạy song song đa tên miền: Client (fashionbee.store) và Admin (backoffice.fashionbee.store) với chứng chỉ tin cậy (Trusted Certificate).
   
   7. Animation & Interaction (Hiệu ứng & Tương tác)
      🎬 "framer-motion": "^12.23.26": Thư viện "tiêu chuẩn vàng" (Gold Standard) để xử lý chuyển động trong React.
         - Declarative Syntax (Tư duy khai báo): Thay vì viết logic JS phức tạp để tính toán từng khung hình (imperative), bạn chỉ cần định nghĩa trạng thái đầu và cuối (Props: initial, animate, exit), thư viện sẽ tự động nội suy (interpolate) ra chuyển động mượt mà.
         
         - Auto Layout Animations: Giải quyết bài toán khó nhất của CSS - tự động tạo hiệu ứng trượt mượt mà cho các phần tử xung quanh khi cấu trúc DOM thay đổi (ví dụ: khi filter danh sách hoặc xóa một dòng trong bảng, các phần tử còn lại tự động lấp chỗ trống thay vì giật cục).
         
         - Gestures & Physics: Tích hợp sẵn hệ thống vật lý (lò xo, ma sát) vào các tương tác người dùng như Kéo thả (Drag), Vuốt (Pan) và Hover thông qua các components `<motion />` thay thế cho thẻ HTML thông thường.
   
   8. CSS Utilities (Quản lý ClassName)
      🛠️ clsx "^2.1.1": Tiện ích siêu nhỏ gọn giúp viết logic điều kiện cho className.
         - Thay vì nối chuỗi thủ công, bạn có thể viết: `clsx("btn", isActive && "btn-active")`.
      
      🎨 tailwind-merge "^3.4.0": Giải quyết xung đột class Tailwind thông minh.
         - Vấn đề: Khi truyền props `className="p-4"` vào một component đã có sẵn `p-2`. CSS thường bị xung đột không biết lấy cái nào.
         - Giải pháp: Thư viện này sẽ tự động loại bỏ `p-2` và chỉ giữ lại `p-4` (class sau cùng thắng). 
         - Kết hợp với `clsx` tạo thành hàm `cn()` huyền thoại trong các dự án shadcn/ui.
      
      🎨 class-variance-authority (cva): "^0.7.1"
         - Mục đích: Tạo ra các component đa biến thể (Variants) một cách có cấu trúc thay vì viết logic `if/else` rối rắm trong className.
         - Cách dùng: Định nghĩa các trạng thái như `variant` (default, destructive, outline, ghost) và `size` (sm, lg, icon).
         - Sử dụng tại: `src/components/ui/button.tsx` để tạo ra Button tái sử dụng được ở khắp nơi.
## AI
   - Generation code form Image: 
      + https://ui2code.ai/prompt-to-ui?utm_source=chatgpt.com
   - 

## Quick Links
- [✨ Visit Website](https://tailadmin.com)
- [📄 Documentation](https://tailadmin.com/docs)
- [⬇️ Download](https://tailadmin.com/download)
- [🖌️ Figma Design File (Community Edition)](https://www.figma.com/community/file/1214477970819985778)
- [⚡ Get PRO Version](https://tailadmin.com/pricing)

## Components
TailAdmin là điểm khởi đầu được thiết kế sẵn để xây dựng bảng điều khiển dựa trên web bằng React.js và Tailwind CSS. Template bao gồm:

- Thanh bên (sidebar) tinh tế và dễ tiếp cận.
- Các thành phần trực quan hóa dữ liệu.
- Trang quản lý hồ sơ và trang 404 dựng sẵn.
- Bảng và Biểu đồ (Đường và Cột).
- Các biểu mẫu xác thực và phần tử nhập liệu.
- Cảnh báo (Alerts), Menu thả xuống (Dropdowns), Hộp thoại (Modals), Nút bấm và hơn thế nữa.
- Không thể quên Chế độ tối (Dark Mode) 🕶️
- All components are built with React and styled using Tailwind CSS for easy customization.

Tất cả các thành phần đều được xây dựng bằng React và tạo kiểu bằng Tailwind CSS để dễ dàng tùy chỉnh.

## 📂 Cấu trúc Dự án (Dành cho người mới bắt đầu)

1. Các file cấu hình (Tại thư mục gốc)
   ---package.json: Hộ chiếu của dự án.
      - Chứa thông tin dự án (tên, phiên bản).
      - dependencies: Danh sách các thư viện cần thiết để chạy dự án (như React, Tailwind).
      - các câu lệnh chạy (scripts như dev, build) (ví dụ: npm run dev để chạy thử).
      - 💡 Mẹo: Khi mới tải về, lệnh npm install sẽ đọc file này để tải toàn bộ thư viện về.
   ---package-lock.json: 
      - File: khóa cứng phiên bản của thư viện trong node_modules. 
      - Đảm bảo chung 1 phiên bản thư viện. 

   vite.config.ts: File cấu hình cho Vite (công cụ build).
      - Giúp biên dịch code TypeScript/React thành code mà trình duyệt hiểu được.
      - Triển khai: 
         + Dùng để thiết lập server ảo (port bao nhiêu)
         + Cấu hình alias (viết tắt đường dẫn)
         + Và cách đóng gói (build) ứng dụng để đưa lên production.


   tsconfig.json, tsconfig.app.json, tsconfig.node.json: 
      - Các file cấu hình cho TypeScript.
      - Triển khai: Quy định các luật lệ kiểm tra lỗi code 
         (ví dụ: có cho phép biến any không, target phiên bản JS nào). 
      - Vite chia nhỏ ra app (cho code trong src) và node (cho file config) để tối ưu hiệu suất.

   index.html: File HTML chính duy nhất.
      - React sẽ "vẽ" toàn bộ giao diện vào trong file này.
   
   postcss.config.js: 
      - Cấu hình cho PostCSS.
      - Triển khai: Trong dự án này, nó chủ yếu dùng để gọi Tailwind CSS và Autoprefixer (tự động thêm tiền tố css cho các trình duyệt cũ) chạy mỗi khi bạn lưu file CSS.
   
   eslint.config.js: 
      - Ý nghĩa: Cấu hình cho ESLint.
      - Triển khai: Giúp phát hiện lỗi cú pháp, lỗi logic hoặc code không chuẩn style ngay trong lúc bạn đang gõ code (ví dụ: khai báo biến mà không dùng).

2. Thư mục src/ (Source Code - Nơi bạn viết code)
   ---Đây là nơi chứa toàn bộ mã nguồn của ứng dụng:

   main.tsx: 🚦 Điểm khởi đầu.
      - File này sẽ chạy đầu tiên, gọi React khởi động và gắn ứng dụng vào index.html.

   App.tsx: 🧩 Component gốc.
      - Nơi cấu hình các tuyến đường (routing) chính của ứng dụng.
      - khai báo các đường dẫn URL nào sẽ dẫn đến Page nào 
         (ví dụ: / -> Dashboard, /signin -> Login).
   
   index.css: 
      - File chứa CSS toàn cục (Global Styles), 
      - Thường dùng để import Tailwind directives (@tailwind base;...) và các font chữ.
   
   vite-env.d.ts & svg.d.ts:
      - Các file định nghĩa kiểu (Type definitions) cho TypeScript.
      - Chúng giúp TypeScript hiểu được các biến môi trường của Vite và cách import file ảnh .svg vào code React mà không bị báo lỗi đỏ.

3. Các Folder
  
   * src/layouts: Bộ khung xương giao diện. Bao gồm các file: 
      - AppLayout.tsx: 
         + Component bố cục chính.
         + Bao gồm: Sidebar (trái), Header/Navbar (bên trên) và phần Content thay đổi ở giữa. Mọi trang Dashboard đều được bọc bởi component này.
         + Giúp giao diện đồng nhất giữa các trang.
      
      - AppHeader.tsx: 
         + Thanh điều hướng trên cùng (Navbar)
         + Chứa nút toggle menu, thông báo, và avatar người dùng.

      - SidebarWidget.tsx: Một widget nhỏ (ví dụ: quảng cáo nâng cấp PRO) đôi khi nằm ở dưới cùng của Sidebar.
      - Backdrop.tsx: Lớp màn đen mờ che phủ nội dung khi mở Sidebar trên giao diện Mobile.

   * src/pages (Các trang màn hình)
      - Mỗi file trong này tương ứng với một đường dẫn URL cụ thể. 
      - Chúng tập hợp các components lại để tạo thành một giao diện hoàn chỉnh.
      - Bao gồm: 
         + Dashboard/Home.tsx: Trang chủ Dashboard. Chứa các biểu đồ thống kê và bảng số liệu tổng quan.
         + AuthPages/: Chứa các trang xác thực: bao gồm: 
            ++ SignIn.tsx: Trang Đăng nhập.
            ++ SignUp.tsx: Trang Đăng ký.
            ++ AuthPageLayout.tsx: Layout riêng cho trang đăng nhập/đăng ký (thường không có Sidebar/Header).
         
         + UserProfiles.tsx: Trang thông tin cá nhân người dùng.
         + Calendar.tsx: Trang hiển thị lịch.
         + Blank.tsx: Một trang trắng mẫu để bạn bắt đầu một trang mới.
         + OtherPage/NotFound.tsx: Trang báo lỗi 404 khi người dùng vào link sai.
         + Charts/, Forms/, Tables/, UiElements/: Các trang demo hiển thị bộ sưu tập các thành phần giao diện (nút bấm, bảng, biểu đồ...) để bạn tham khảo cách dùng code.
   
   * src/context (Quản lý trạng thái toàn cục)
      - Dùng React Context API để chia sẻ dữ liệu giữa các component mà không cần truyền props qua quá nhiều cấp.
         + SidebarContext.tsx: Quản lý trạng thái đóng/mở của Sidebar (đặc biệt quan trọng trên mobile).
         + ThemeContext.tsx: Quản lý chế độ Sáng/Tối (Light/Dark mode) của toàn bộ ứng dụng.

   * src/hooks (Custom Hooks): 
      - Các hàm logic tái sử dụng được tách ra khỏi giao diện.
         + useGoBack.ts: Logic xử lý nút "Quay lại" trang trước đó.
         + useModal.ts: Logic quản lý trạng thái đóng/mở của các cửa sổ Modal (popup).

   * src/components (Thành phần giao diện)
      - Đây là thư mục lớn nhất, chứa các viên gạch xây dựng nên ứng dụng.
      
      ** components/ui (Base UI Components): 
         Các component nhỏ nhất, không chứa logic nghiệp vụ, chỉ lo việc hiển thị đẹp (Atomic Design).
         - button/Button.tsx: Nút bấm chuẩn của dự án (có thể chỉnh màu, size).
         - badge/Badge.tsx: Nhãn nhỏ (ví dụ: "New", "Pending").
         - alert/Alert.tsx: Thông báo cảnh báo (Success, Error, Warning).
         - avatar/Avatar.tsx: Hiển thị ảnh đại diện người dùng hình tròn.
         - modal/index.tsx: Cửa sổ bật lên (Popup).
         - table/index.tsx: Cấu trúc bảng cơ bản.
         - dropdown/*: Các menu thả xuống.
      
      ** components/common (Thành phần dùng chung): 
         Các component phức tạp hơn một chút, được dùng lặp lại ở nhiều trang.
         - PageBreadCrumb.tsx: Thanh điều hướng phân cấp (Ví dụ: Dashboard / Users / List).
         - PageMeta.tsx: Quản lý thẻ <title> và meta tags cho SEO của từng trang.
         - ThemeToggleButton.tsx & ThemeTogglerTwo.tsx: Nút gạt chuyển chế độ Sáng/Tối.
         - ComponentCard.tsx: Khung chứa (Card) bao quanh các nội dung để tạo bóng đổ, viền trắng đẹp mắt.
         - ScrollToTop.tsx: Nút bấm để cuộn nhanh lên đầu trang.

      
      ** components/form (Xử lý biểu mẫu)
         - Form.tsx, Label.tsx: Các wrapper cho thẻ <form> và <label>.
         - input/*: Các loại ô nhập liệu (Text, Checkbox, Radio, File upload, TextArea).
         - switch/Switch.tsx: Nút gạt Bật/Tắt (Toggle).
         - Select.tsx, MultiSelect.tsx: Menu chọn một hoặc nhiều giá trị.
         - date-picker.tsx: Component chọn ngày tháng.
      
      ** components/header
         Các phần tử nằm trên thanh Header.
         - Header.tsx: Tập hợp các nút bên dưới.
         - NotificationDropdown.tsx: Chuông thông báo và danh sách thông báo xổ xuống.
         - UserDropdown.tsx: Avatar người dùng và menu (Profile, Logout...).
      
      ** components/charts
         Cấu hình thư viện biểu đồ (thường là ApexCharts).
         - bar/BarChartOne.tsx: Biểu đồ cột.
         - line/LineChartOne.tsx: Biểu đồ đường.
      ** components/auth
         - SignInForm.tsx: Form nhập email/pass để đăng nhập.
         - SignUpForm.tsx: Form đăng ký tài khoản.
      
      ** components/UserProfile
         - Header.tsx: Tập hợp các nút bên dưới.
         - NotificationDropdown.tsx: Chuông thông báo và danh sách thông báo xổ xuống.
         - UserDropdown.tsx: Avatar người dùng và menu (Profile, Logout...).

   components/: Các thành phần nhỏ có thể tái sử dụng.
      - VD: Nút bấm, Thẻ Card, Header...
      - Dùng lại ở nhiều nơi để đỡ phải viết lại code.

   hooks/ & utils/: Các hàm xử lý logic dùng chung.
      - Chứa các hàm xử lý logic, tính toán hoặc xử lý dữ liệu dùng chung.

## 🛠️ Giải thích chi tiết công nghệ sử dụng (Dựa trên node_modules)
1. React (v19)
   ---Là gì: Thư viện UI Component (Component giao diện người dùng).
   Mục đích: Xây dựng giao diện tương tác (User Interfaces - UI).
      - Thay vì tải lại cả trang web mỗi khi bấm nút, React chỉ cập nhật phần giao diện cần thiết (Virtual DOM) giúp ứng dụng nhanh hơn.
   Đặc điểm:
      - Sử dụng các **Components** (thành phần giao diện tái sử dụng được) để xây dựng UI.
      - Sử dụng **Hooks** (như useState, useEffect) để quản lý trạng thái và logic dữ liệu.
   Lưu ý:
      - React là thư viện cốt lõi để xử lý logic và render UI.
      - Nếu muốn thêm các bộ giao diện có sẵn, bạn có thể cài thêm thư viện UI khác như **Material UI (MUI)** hoặc **Ant Design**.
      
   2. Tailwind CSS (v4.0.8)
         ---Là gì: Framework CSS dạng Utility-first (Ưu tiên tiện ích).
         Tại sao dùng:
            - Thay vì phải tạo file .css riêng và viết từng dòng CSS truyền thống (như margin: 10px; color: red;).
            - Bạn chỉ cần viết các lớp tiện ích (utility classes) trực tiếp vào thuộc tính class (hoặc className trong React) của HTML.
         Ví dụ:
            - Viết: <div className="text-red-500 p-4">Lỗi</div>
            - Được hiểu là: Chữ màu đỏ (text-red-500), khoảng đệm (padding) 1rem (p-4).
         Lợi ích: Giúp tốc độ thiết kế giao diện nhanh hơn đáng kể và đảm bảo tính nhất quán.

   3. Vite
      ---Là gì: Build tool (Công cụ đóng gói và chạy dự án).
      Vai trò:
         - Biên dịch: Chuyển đổi các file .tsx (TypeScript + React) thành .js (JavaScript thuần) để trình duyệt chạy được.
         - Hot Reload: Khi bạn sửa code và lưu (Ctrl+S), trình duyệt cập nhật ngay lập tức (dưới 1 giây) mà không cần phải F5 (tải lại trang).

   4. TypeScript
      ---Là gì: Một phiên bản nâng cấp ("Superset") của JavaScript.
      Vai trò: Giúp code an toàn hơn (Type-safety - An toàn kiểu dữ liệu).
         - Nó sẽ báo lỗi ngay lập tức khi bạn gõ code nếu bạn truyền sai kiểu dữ liệu (ví dụ: cần truyền số mà lại truyền chữ).
         - Giúp tránh các lỗi phổ biến khi ứng dụng chạy thực tế.
   
   5. Redux (redux): Để quản lý trạng thái (state) dữ liệu toàn cục của ứng dụng.
   6. ApexCharts (apexcharts, react-apexcharts): Dùng để vẽ biểu đồ đẹp (rất quan trọng cho Admin Dashboard).
   7. FullCalendar (@fullcalendar): Thư viện lịch sự kiện chuyên nghiệp.
   8. React Dropzone (react-dropzone): Tính năng kéo thả file để upload.
   9. jVectorMap (@react-jvectormap): Bản đồ vector (thường dùng hiển thị thống kê địa lý).
   10. Swiper (swiper): Thư viện tạo slider/carousel.
   
## Prerequisites: Yêu cầu cài đặt (Quan trọng)

   1. Yêu cầu tiên quyết
      Node.js: Phiên bản 18.x trở lên (Khuyên dùng 20.x).

   2. Cài đặt thư viện (Dependencies): Chạy lệnh này để tải tất cả thư viện khai báo trong package.json:
      npm install
   3. Chạy dự án (Môi trường Dev): Lệnh này sẽ khởi động Vite server:
      npm run dev (C:\Users\ADMIN\Downloads\free-react-tailwind-admin-dashboard-main>)

## Tóm tắt quy trình hoạt động:
   - Ứng dụng chạy từ main.tsx.
   - Gọi App.tsx để xem URL hiện tại là gì.
   - Nếu URL là /, nó gọi AppLayout.
   - AppLayout hiển thị AppSidebar và AppHeader.
   - Phần giữa Layout sẽ load pages/Dashboard/Home.tsx.
   - Home.tsx sẽ gọi các component con như EcommerceMetrics, MonthlySalesChart từ thư mục components/ecommerce để hiển thị dữ liệu.
