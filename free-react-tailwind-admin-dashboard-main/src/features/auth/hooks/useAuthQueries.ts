// import { useQuery } from '@tanstack/react-query';
// import { useEffect } from 'react';
// import { authKeys } from '../keys/auth.keys';
// import { authService } from '../services/auth.service';
// import { useAuthStore } from '../stores/auth.store';

// export const useCheckSession = () => {
//   /**
//      * Hook này dùng để đồng bộ lại thông tin User từ Server về Store
//      * (Phòng trường hợp LocalStorage bị cũ hoặc User bị khóa bên Server)
//      */

//   const { setAuth, logout, isAuthenticated } = useAuthStore();

//   const query = useQuery({
//     queryKey: authKeys.AUTH_ADMIN.ME(),
//     queryFn: authService.getMe,

//     // --- BEST PRACTICE ---
//     // 1. Nếu đã có data trong cache/store, dùng luôn không chờ
//     // 2. Vẫn gọi API ngầm để check xem user có bị khóa không
//     staleTime: 1000 * 60 * 5, // 5 phút mới coi là cũ
//     retry: false, // Nếu lỗi 401 thì fail luôn, đừng cố thử lại
//     refetchOnWindowFocus: true, // Tab qua lại thì check lại cho chắc (Security)
//   });

//   // Đồng bộ Server State (Query) -> Client State (Zustand)
//   useEffect(() => {
//     if (query.data) {
//       setAuth(query.data);
//     } else if (query.isError) {
//       // Nếu API báo lỗi (Token hết hạn/User bị block), xóa ngay Store
//       logout();
//     }
//   }, [query.data, query.isError, setAuth, logout]);

//   return query;
// };