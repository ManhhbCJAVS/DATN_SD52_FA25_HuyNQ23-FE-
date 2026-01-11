import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { IUser } from '../types/IAuth.type';

/**
 * @overview AUTH STORE (Zustand)
 * Quản lý toàn bộ Global State liên quan đến xác thực người dùng.
 * * @behavior
 * 1. Persistence: Tự động lưu state vào `localStorage`. F5 trình duyệt KHÔNG bị mất đăng nhập.
 * 2. Reactivity: Component sử dụng hook này sẽ tự động re-render khi user login/logout.
 * 3. [DEV ONLY]: Hiện tại đang Hardcode User Admin để bỏ qua bước login khi phát triển.
 */

interface AuthState {
  user: IUser | null;
  isAuthenticated: boolean;
  setAuth: (user: IUser) => void;
  logout: () => void;
}

const FAKE_ADMIN_USER: IUser = {
  // Lưu ý: Các trường này phải khớp với interface IUser của bạn
  id: 'fake-admin-id-999', // hoặc id
  name: 'Super Admin (Fake)',
  email: 'admin@fake.com',
  role: 'ADMIN', // Quan trọng: Phải đúng string hoặc Enum quyền Admin
  avatar: 'https://i.pravatar.cc/150?img=12', // Ảnh mạng cho đẹp
};

// Lấy thông tin user: F5. 
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: FAKE_ADMIN_USER,
      isAuthenticated: true,
      // Hàm setAuth: Gọi khi Login thành công -> Cập nhật Store -> Trigger re-render UI
      setAuth: (user) => set({ user, isAuthenticated: true }),
      // Hàm logout: Xóa user khỏi Store -> Xóa khỏi LocalStorage -> UI chuyển về trang Login
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      // --- Configuration cho Middleware Persist ---

      name: 'admin-auth-storage', // Tên Key nằm trong LocalStorage (F12 -> Application)
      storage: createJSONStorage(() => localStorage), // Dùng LocalStorage (tắt tab vẫn còn)
      // Partialize: Chỉ định những field nào được phép lưu xuống ổ cứng (Storage).
      // Ở đây ta lưu cả `user` và `isAuthenticated` để khi F5 khôi phục lại nguyên trạng.
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);
// const u = useAuthStore(s => s.user)
// Đăng ký theo dõi (Subscribe) => render component mỗi khi biến đổi.

// const u = useAuthStore.getState().user
// Nó gọi thẳng vào object state hiện tại.
// Lấy một lần rồi thôi (Snapshot).
// Khi user trong store đổi, biến u giữ nguyên giá trị cũ. Component KHÔNG Render lại.