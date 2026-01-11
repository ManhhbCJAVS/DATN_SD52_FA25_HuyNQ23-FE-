1. Một số quy tắc phổ biến khi đặt tên file / folder trong React + TypeScript
    1. Component → PascalCase
        - Tên component React thường dùng PascalCase.
        - Đây là cách gần như “chuẩn” vì rõ ràng đây là một component.
        - ví dụ: UserProfile.tsx / ProductCard.tsx, UserProfile.tsx.
    
    2. Hooks → bắt đầu với use, camelCase
        - Custom hook nên được đặt tên bắt đầu bằng use.
        - Ví dụ useAuth.ts hoặc useFetchData.ts. Đây là quy ước React để dễ nhận biết hook. 
        - Và vì đó là một hàm, nên thường dùng camelCase.
    
    3. Types / Interfaces
        - Đối với TypeScript, nhiều dự án dùng tiền tố I cho interface, ví dụ IUser.ts hoặc IUserProps.ts. 
        - Có thể dùng T làm prefix nếu là type alias: TUser = { ... }. 

    4. Hằng số / constants
        - Giá trị hằng (constant) định nghĩa toàn cục thường đặt tên UPPER_SNAKE_CASE, ví dụ: API_URL, MAX_RETRIES. 
    
    6. Folder / File không phải Component (utils, services, config, …)
        - Viết thường + Số nhiều/ít (tùy ngữ cảnh đặt cho hợp lý)
        - Ví dụ: 
            + layouts, hooks, pages, services, configs...ect
            + layouts/admin, layouts/client.
    7. Folder child (thư mục con)
        - Ví dụ: 
            ├── configs/
                │   ├── http/
                │   │   ├── axios.config.ts
                │   │   ├── axios.client.ts
                │   │   └── axios.interceptors.ts
                │   ├── i18n/
                │   │   ├── i18n.config.ts
                │   │   └── vi.json                
     
2. Giải thích 
    I. App.tsx
        - App.tsx chỉ giữ 2 việc:
            + Import toàn bộ Router từ /routes
            + Bao bọc các Context lớn (ThemeProvider, AuthProvider,...)        
        👉 App.tsx không bao giờ chứa logic route.
    
    II. 

1. 
    - Theme = tập hợp quy tắc giao diện (màu, khoảng cách, cỡ chữ, bóng, border-radius, v.v.) 
    - Gọi chung là design tokens — dùng để giữ nhất quán toàn ứng dụng.

2.       <AppWrapper>             {/* 2. AppWrapper (HelmetProvider, Toast, ...) */}

ProtectedAdminRoute không tự làm login : đọc state từ provider và quyết định redirect hay render admin UI.
    — nó chỉ quyết định render hay redirect.

Provider: xử lý phần data — restore session / login / logout / fetch me — không redirect.
StaffAuthenContext

component không gọi axios trực tiếp nếu có thể — dùng hook → gọi service → xử lý UI.

Co-locate types: kiểu TypeScript liên quan API (response, request) nên nằm gần service hoặc trong types/.



        