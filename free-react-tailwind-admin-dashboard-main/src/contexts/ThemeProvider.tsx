"use client";

import type React from "react";
import { createContext, useState, useContext, useEffect } from "react";

// 1. Định nghĩa kiểu dữ liệu (Quy tắc an toàn)
type Theme = "light" | "dark"; // Theme chỉ được là chữ "light" hoặc "dark"

type ThemeContextType = {
  theme: Theme; // Biến chứa giá trị hiện tại
  toggleTheme: () => void; // Hàm (cái công tắc) để đổi theme
};

// 2. Tạo Context (Cái kênh rỗng ban đầu) & dữ liệu Context 1/2 dạng sau: ThemeContext | undefined. 
// Giá trị khởi tạo là undefined để bắt lỗi nếu quên bọc Provider.
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Functional Component (FC): nhận một tham số đầu vào (prop) tên là children (ReactNode)
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // 3. State (Bộ nhớ tạm thời của React)
  const [theme, setTheme] = useState<Theme>("light");
  // isInitialized: Biến cờ để biết code đã chạy xong lần đầu ở phía client chưa
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Lục tìm trong "kho" (localStorage) xem có lưu 'theme' nào không
    const savedTheme = localStorage.getItem("theme") as Theme | null;
    // Nếu có thì dùng cái đã lưu, không thì dùng mặc định "light"
    const initialTheme = savedTheme || "light"; // Default to light theme

    setTheme(initialTheme);
    setIsInitialized(true);
  }, []);// chạy 1 lần duy nhất

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("theme", theme);
      if (theme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  }, [theme, isInitialized]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};


// component con có dùng useTheme() BẮT BUỘC phải render lại (chạy lại hàm).
// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  const context = useContext(ThemeContext); // = value ở Provider.
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
