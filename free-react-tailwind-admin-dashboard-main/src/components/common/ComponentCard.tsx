import { memo } from "react";

/**
 * ============================================================================
 * 📦 COMPONENT: ComponentCard (Wrapper UI)
 * ============================================================================
 * * 🎯 MỤC ĐÍCH (GOAL):
 * - Tạo ra một khung bao bọc chuẩn (Card) cho các nội dung chính của trang quản trị.
 * - Đảm bảo sự nhất quán về UI (Border, Shadow, Padding, Header) trên toàn hệ thống.
 * - Hỗ trợ Header linh hoạt: Có thể chỉ có Title, hoặc Title + Action Buttons.
 * * ⚙️ CƠ CHẾ HOẠT ĐỘNG (MECHANISM):
 * - Nhận `children` làm nội dung chính (Body).
 * - Nhận `title` & `desc` làm nội dung Header (bên trái).
 * - [NEW] Nhận `action` để render các nút bấm/công cụ ở góc phải Header.
 * * ⚠️ HIỆU NĂNG (PERFORMANCE):
 * - Sử dụng `memo` để tránh re-render không cần thiết khi props không đổi.
 * - Tuy nhiên, nếu truyền `action` là JSX inline (VD: <button>...), nó vẫn có thể gây re-render nhẹ.
 * (Khuyến nghị component cha nên memoize các nút bấm phức tạp nếu cần).
 * ============================================================================
 */

interface ComponentCardProps {
  title?: string;           // 📝 Tiêu đề chính (Bắt buộc nếu muốn hiện Header)
  desc?: string;            // 📝 Mô tả phụ dưới tiêu đề
  children: React.ReactNode;// 📦 Nội dung chính (Body)
  className?: string;       // 🎨 Class tùy biến cho Wrapper ngoài cùng

  // 🆕 [NEW FEATURE] Khu vực hành động bên phải Header (VD: Nút "Tạo mới", "Xuất Excel")
  action?: React.ReactNode;
}

const ComponentCard: React.FC<ComponentCardProps> = ({
  title,
  children,
  className = "",
  desc = "",
  action,
}) => {
  // Log để debug re-render (Chỉ dùng trong Dev)
  if (process.env.NODE_ENV === 'development') {
    console.log("[ComponentCard] re-render:", title);
  }

  return (
    // 🛡️ Wrapper: Khung viền, nền trắng, bo góc
    <div
      className={`rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] ${className}`}
    >
      {/* 🏗️ HEADER SECTION 
        Chỉ render nếu có title hoặc action.
        Sử dụng Flexbox để dàn trang: Title bên trái, Action bên phải.
      */}
      {(title || action) && (
        <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

            {/* LEFT: Title & Description */}
            <div className="flex-1">
              {title && (
                <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
                  {title}
                </h3>
              )}
              {desc && (
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {desc}
                </p>
              )}
            </div>

            {/* RIGHT: Action Area (Optional) */}
            {action && (
              <div className="flex items-center gap-3 shrink-0">
                {action}
              </div>
            )}

          </div>
        </div>
      )}

      {/* 📦 BODY SECTION */}
      <div className="p-4 sm:p-6">
        <div className="space-y-6">
          {children}
        </div>
      </div>
    </div>
  );
};

// ⚡ Memoization để tối ưu hiệu năng
export default memo(ComponentCard);