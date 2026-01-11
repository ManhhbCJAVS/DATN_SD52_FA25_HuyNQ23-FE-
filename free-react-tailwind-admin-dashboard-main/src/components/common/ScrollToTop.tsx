import { useEffect } from "react";
import { useLocation } from "react-router";

export function ScrollToTop() {

  // 1. Lấy thông tin địa chỉ hiện tại (GPS)
  // useLocation() trả về một object, ta chỉ lấy "pathname" (ví dụ: "/san-pham", "/lien-he")
  const { pathname } = useLocation();

  // 2. Kích hoạt hành động (Side Effect)
  useEffect(() => {
    // 3. Ra lệnh cho trình duyệt cuộn thanh scroll
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth", // Hiệu ứng: Trượt nhẹ nhàng (thay vì giật cái rụp)
    });
  }, [pathname]); // <--- Mảng phụ thuộc (Dependency Array)

  return null;
}
