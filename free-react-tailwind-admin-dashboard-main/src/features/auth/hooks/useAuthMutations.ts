import { ROLES } from '@/constants/roles';
import { PATH } from '@/routers/routePaths';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { authKeys } from '../keys/auth.keys';
import { authService } from '../services/auth.service';
import { useAuthStore } from '../stores/auth.store';

export const useAuthMutations = () => {
  console.log('re-render: useAuthMutations');
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // 2. Lấy Search Params từ URL hiện tại (Trang Login)
  const [searchParams] = useSearchParams();

  // --- LOGIN ---
  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: async (response) => {
      toast.success(response.message);
      const { userId } = response.data; // (Dựa theo interface ISignInResponse)
      try {
        const userInfo = await queryClient.fetchQuery({
          queryKey: authKeys.AUTH_ADMIN.ME(),
          queryFn: () => authService.getMe(userId),
          staleTime: Infinity, // Đánh dấu data này luôn tươi để đỡ fetch lại ngay sau đó
        }).then((res) => res.data);
        console.log("Login success and GetMe success:", userInfo);
        // 3. Cập nhật state (Zustand/Context) & cache
        useAuthStore.getState().setAuth(userInfo);
        queryClient.setQueryData(authKeys.AUTH_ADMIN.ME(), userInfo);

        // 4. XỬ LÝ LOGIC ĐIỀU HƯỚNG ---
        // Lấy đường dẫn user muốn vào trước đó (nếu có)
        const previousPath = searchParams.get("from");
        // B. Xác định đường dẫn mặc định (nếu không có 'from')
        const defaultPath = userInfo.role === ROLES.ADMIN ? PATH.ADMIN.DASHBOARD : PATH.POS;
        // C. Điều hướng (Ưu tiên previousPath, nếu không có thì về defaultPath)
        // { replace: true } giúp xóa lịch sử trang Login, user bấm Back sẽ không bị quay lại Login
        console.log(previousPath, defaultPath);
        navigate(previousPath || defaultPath, { replace: true });
      } catch (error) {
        console.error("Login success but GetMe failed:", error);
        toast.error("Không thể lấy thông tin người dùng.");
        // Lỗi giữa chừng => Xóa. 
        useAuthStore.getState().logout();
        queryClient.clear(); //xóa tất cả caChe.
      }
    }
  });

  // --- LOGOUT ---
  const logoutMutation = useMutation({
    mutationFn: authService.logout,
    onSettled: () => {
      useAuthStore.getState().logout(); // Xóa Zustand (và LocalStorage nhờ persist)
      queryClient.clear(); // Xóa Cache React Query
      toast.success('Đã đăng xuất');
      navigate(PATH.AUTH.LOGIN);
    },
  });

  return {
    login: loginMutation,
    logout: logoutMutation,
  };
};