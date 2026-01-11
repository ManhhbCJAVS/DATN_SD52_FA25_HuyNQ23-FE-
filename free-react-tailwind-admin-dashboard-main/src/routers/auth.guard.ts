// auth.loader.ts
import { UserRole } from "@/constants/roles";
import { useAuthStore } from "@/features/auth/stores/auth.store";
import { LoaderFunctionArgs, redirect } from "react-router-dom";
import { PATH } from "./routePaths";

// 1. Đây là một hàm Factory (Nhà máy sản xuất loader)
// Nó nhận vào 'allowedRoles' và TRẢ VỀ một hàm loader chuẩn

export const requireRoleLoader = (allowedRoles: UserRole[]) => {
  // Đây mới là hàm loader thực sự sẽ được Router gọi
  return async ({ request }: LoaderFunctionArgs) => {
    console.log("re-render: requireRoleLoader");
    // 1. Snapshot User (user hiện tại)
    const user = useAuthStore.getState().user;

    // ---------------------------------------------------------
    // CASE 1: CHƯA LOGIN -> VỀ TRANG LOGIN (Dùng PATH chuẩn)
    // ---------------------------------------------------------
    if (!user) {
      useUiStore.getState().showFlashMessage(
        SYSTEM_MESSAGE.LOGIN_REQUIRED, // "Vui lòng đăng nhập để tiếp tục."
        FLASH_TYPE.ERROR
      );
      // 1. Tạo một cái "hộp" chuyên dụng để xử lý các tham số trên URL (?a=1&b=2...)
      const params = new URLSearchParams();
      // -> Output dòng này: params = {} (Một object rỗng chuẩn bị chứa dữ liệu)
      // 2. Lấy đường dẫn hiện tại và nhét vào cái hộp đó với nhãn là "from" 
      // request.url = "http://localhost:3000/admin/dashboard"
      // new URL(request.url).pathname = "/admin/dashboard" (Chỉ lấy phần đuôi)
      params.set("from", new URL(request.url).pathname);
      // -> Output dòng này: params = { from: "/admin/dashboard" }
      // 3. Biến cái hộp thành chuỗi text và gắn vào link login
      // params.toString() sẽ tự động mã hóa ký tự đặc biệt: "/admin/dashboard" -> "%2Fadmin%2Fdashboard"
      return redirect(`${PATH.AUTH.LOGIN}?${params.toString()}`);
      // -> Output thực tế: Chuyển hướng người dùng đến "/login?from=%2Fadmin%2Fdashboard"
    }

    const userRole = user.role as UserRole;
    // Logic kiểm tra quyền => thông báo nếu không đủ quyền. 
    if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
      useUiStore.getState().showFlashMessage(
        SYSTEM_MESSAGE.PERMISSION_DENIED, // "Bạn không có quyền truy cập trang này."
        FLASH_TYPE.ERROR
      );
      // Referrer (Request Headers): "Tôi đến từ đâu?"
      const referer = request.headers.get("Referer");
      // - Nếu có referer (User bấm link từ trang A sang trang này) -> Trả về trang A.
      // - Nếu referer null (User gõ trực tiếp URL vào trình duyệt) -> Đưa về trang chủ "/" hoặc "/dashboard".
      const backUrl = referer ? referer : PATH.POS;
      return redirect(backUrl);
    }

    return null; // OK thì cho qua
  };
};

import { ROLES } from "@/constants/roles"; // Nhớ import ROLES
import { FLASH_TYPE, SYSTEM_MESSAGE } from "@/constants/ui.toast";
import { useUiStore } from "@/stores/ui.store";

// --- GUARD MỚI: CHẶN NGƯỜI ĐÃ ĐĂNG NHẬP ---
// Tác dụng: Nếu đã login mà cố tình vào /login, /register -> Đá về Dashboard
export const preventAuthAccessLoader = () => {

  return async () => {
    console.log("re-render: preventAuthAccessLoader");
    // 1. Kiểm tra User trong Store
    const user = useAuthStore.getState().user;

    // 2. Nếu ĐÃ CÓ user (Đã đăng nhập)
    if (user) {
      useUiStore.getState().showFlashMessage(
        SYSTEM_MESSAGE.LOGOUT_REQUIRED, // Lấy text chuẩn từ constant
        FLASH_TYPE.ERROR
      );
      // Check role để điều hướng về đúng trang nhà của họ
      const targetPath =
        user.role === ROLES.ADMIN
          ? PATH.ADMIN.DASHBOARD
          : PATH.POS; // Hoặc PATH.SELL.HOME tùy file config của bạn

      // Chuyển hướng ngay lập tức
      return redirect(targetPath);
    }

    // 3. Nếu chưa đăng nhập -> Cho phép đi tiếp (vào trang Login)
    return null;
  }
};

