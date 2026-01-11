import PageMeta from "@/components/common/PageMeta";
import SignInForm from "@/features/auth/components/SignInForm";
import { useFlashMessage } from "@/hooks/useFlashMessage";
import AuthCenteredLayout from "./AuthCenteredLayout";

export default function SignIn() {
  console.log("re-render: SignIn");
  useFlashMessage();

  return (
    <>
      <PageMeta
        title="Đăng nhập | Quản trị hệ thống"
        description="Trang đăng nhập an toàn dành cho quản trị viên. Vui lòng nhập thông tin xác thực để truy cập bảng điều khiển."
      />
      <AuthCenteredLayout>
        <SignInForm />
      </AuthCenteredLayout>
    </>
  );
}
