import GridShape from "@/components/common/GridShape";
import ThemeTogglerTwo from "@/components/common/ThemeTogglerTwo";
import React from "react";

/**
 * AuthCenteredLayout
 * * Layout dạng Card nằm giữa màn hình.
 * - Desktop: Chia 2 cột (Trái: Content / Phải: Image).
 * - Mobile: 1 cột (Content).
 */
export default function AuthCenteredLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        // Nền xám nhạt bao phủ toàn màn hình
        <div className="relative min-h-screen flex items-center justify-center bg-gray-100 p-4 dark:bg-gray-900 sm:p-6">

            {/* Thẻ Card chính: Giới hạn chiều rộng, bo góc, đổ bóng */}
            <div className="w-full max-w-[1000px] overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-gray-800">
                <div className="flex flex-col lg:flex-row h-full min-h-[600px]">

                    {/* --- CỘT TRÁI: FORM CONTAINER --- */}
                    {/* Nơi chứa SignInForm được truyền vào */}
                    <div className="w-full lg:w-1/2 p-6 sm:p-10 flex flex-col justify-center">
                        {children}
                    </div>

                    {/* --- CỘT PHẢI: IMAGE/BANNER --- */}
                    {/* Ẩn trên mobile, hiện trên desktop */}
                    <div className="hidden lg:block w-1/2 relative bg-brand-900">
                        {/* Bạn có thể thay đổi đường dẫn ảnh tại đây */}
                        <img
                            src="https://images.unsplash.com/photo-1497294815431-9365093b7331?q=80&w=2070&auto=format&fit=crop"
                            alt="Office Background"
                            className="absolute inset-0 w-full h-full object-cover opacity-90"
                        />

                        {/* Overlay màu tối để text dễ đọc hơn nếu cần, hoặc trang trí */}
                        <div className="absolute inset-0 bg-brand-950/20 mix-blend-multiply" />

                        {/* Grid Shape trang trí (giữ lại từ thiết kế cũ nếu muốn) */}
                        <div className="absolute top-0 right-0 p-8 opacity-50">
                            <GridShape />
                        </div>

                        <div className="absolute bottom-10 left-10 right-10 text-white">
                            <h3 className="text-2xl font-bold mb-2">Quản trị hệ thống</h3>
                            <p className="text-white/80 text-sm">Chào mừng trở lại. Hãy đăng nhập để truy cập bảng điều khiển.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Nút đổi Theme (Giữ nguyên vị trí cũ) */}
            <div className="fixed z-50 bottom-6 right-6">
                <ThemeTogglerTwo />
            </div>
        </div>
    );
}