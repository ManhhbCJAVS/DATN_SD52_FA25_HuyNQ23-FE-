// src/constants/ui.toast.ts

// 1. Định nghĩa các loại thông báo (Toast Type)
export const FLASH_TYPE = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info',
  WARNING: 'warning',
} as const;
// Tip: `as const` giúp TS hiểu đây là các giá trị cố định (Read-only)

// 2. (Bổ sung thêm) Định nghĩa các thông báo chung (Common Messages)
// Để sau này muốn sửa câu chữ thì chỉ cần sửa 1 chỗ này là toàn web đổi theo.
export const SYSTEM_MESSAGE = {
  LOGIN_REQUIRED: "Vui lòng đăng nhập để tiếp tục.",
  LOGOUT_REQUIRED: "Bạn đã đăng nhập rồi! Vui lòng đăng xuất trước.",
  PERMISSION_DENIED: "Bạn không có quyền truy cập trang này.",
  LOGIN_SUCCESS: "Đăng nhập thành công!",
  ACTION_SUCCESS: "Thao tác thành công!",
  ACTION_FAILED: "Có lỗi xảy ra, vui lòng thử lại.",
} as const;

// Tạo type dựa trên constant để dùng trong Store
export type FlashTypeValues = typeof FLASH_TYPE[keyof typeof FLASH_TYPE];