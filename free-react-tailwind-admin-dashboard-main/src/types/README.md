📌 Nếu type chỉ dùng trong products/ → đặt trong:
    src/features/productsTypes.ts

📌 Nếu type dùng toàn dự án → bỏ vào:
    src/types/productType.ts

📌 Barrel file
    - Barrel file (thường là index.ts hoặc index.tsx) là một file chuyên dùng để gom và xuất (export) tất cả các module trong cùng một folder thông qua một cổng duy nhất.
    - File context/index.tsx sẽ export lại tất cả:
        export * from "./AuthContext";
        export * from "./SidebarContext";
        export * from "./ThemeContext";

    Thay vì: 
        export * from "./AuthContext";
        export * from "./SidebarContext";
        export * from "./ThemeContext";

    Ta sẽ: 
        import { AuthProvider, SidebarProvider, ThemeProvider } from "../context";