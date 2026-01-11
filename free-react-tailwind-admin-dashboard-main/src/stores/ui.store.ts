// src/stores/ui.store.ts
import { FLASH_TYPE, FlashTypeValues } from '@/constants/ui.toast';
import { create } from 'zustand';
// 2. Định nghĩa kiểu dữ liệu (Type) cho loại thông báo.
// Mục đích: Giới hạn chỉ được dùng 4 chữ này, gõ sai sẽ báo lỗi đỏ.


// 3. Định nghĩa cấu trúc (Interface) của một tin nhắn.
// Gồm: nội dung (message) và loại (type).
interface FlashMessage {
    id: number; // <--- THÊM DÒNG NÀY: Để định danh tin nhắn
    type: FlashTypeValues;
    message: string;
}

// 4. Định nghĩa cấu trúc (Interface) của toàn bộ cái Kho (Store).
// Giúp TypeScript hiểu trong kho có biến gì và hàm gì.
interface UiState {
    // Biến lưu tin nhắn hiện tại. Nếu null nghĩa là không có tin nhắn nào.
    flashMessage: FlashMessage | null;

    // Hành động (Action): Hàm để set tin nhắn mới vào kho.
    showFlashMessage: (message: string, type?: FlashTypeValues) => void;

    // Hành động (Action): Hàm để xóa tin nhắn khỏi kho (set về null).
    clearFlashMessage: () => void;
}

// Tạo Store (Lưu ý: KHÔNG dùng persist để tránh lưu vào LocalStorage)
export const useUiStore = create<UiState>((set) => ({
    flashMessage: null,

    // Logic hàm showFlashMessage:
    // Nhận vào `message` và `type` (mặc định là 'success' nếu không truyền).
    // Gọi `set` để cập nhật biến `flashMessage` thành object mới chứa thông tin đó.
    showFlashMessage: (message, type = FLASH_TYPE.SUCCESS) =>
        set({
            flashMessage: {
                id: Date.now(), // <--- THÊM DÒNG NÀY: Tạo ID duy nhất mỗi khi gửi
                message,
                type
            }
        }),

    // Logic hàm clearFlashMessage:
    // Gọi `set` để đưa biến `flashMessage` về lại null.
    clearFlashMessage: () =>
        set({ flashMessage: null }),
}));