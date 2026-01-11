/**
 * @file GlobalToaster.tsx
 * @description Cấu hình Toaster toàn cục: Fix Z-Index & Thêm nút đóng.
 */

import { ToastBar, Toaster, toast } from "react-hot-toast";

// Thêm CSS Animation cho thanh thời gian (Progress Bar)
const progressBarStyle = `
  @keyframes toast-progress {
    0% { width: 100%; }
    100% { width: 0%; }
  }
  .toast-progress-bar {
    animation: toast-progress linear forwards;
  }
`;
export function GlobalToaster() {
  return (
    <>
      <style>{progressBarStyle}</style>
      <Toaster
        position="top-right"
        reverseOrder={false}
        containerStyle={{
          // --- LOGIC VỊ TRÍ ĐỘNG ---
          // Nếu có biến --toast-top thì dùng nó, không thì mặc định 20px
          top: "var(--toast-top, 20px)",
          // Z-Index cao hơn Header (99999) để đảm bảo nổi lên trên mọi thứ
          zIndex: 999999, 
        }}
        toastOptions={{
          duration: 4000, // 4 giây tự tắt
          className: "!bg-white !text-gray-700 !shadow-lg !rounded-lg !p-0 !max-w-md",
        }}
      >
        {(t) => (
          <ToastBar toast={t} style={{ padding: 0, overflow: 'hidden' }}>
            {({ icon, message }) => (
              <div className="flex flex-col w-full min-w-[300px]">
                <div className="flex items-start w-full p-4 gap-3">
                  {/* 1. Icon */}
                  <div className="mt-0.5">{icon}</div>

                  {/* 2. Nội dung */}
                  <div className="flex-1 text-sm font-medium leading-tight pt-0.5">
                    {message}
                  </div>

                  {/* 3. Nút Đóng (X) - Có viền tròn mờ khi hover */}
                  {t.type !== "loading" && (
                    <button
                      onClick={() => toast.dismiss(t.id)}
                      className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-1 transition-colors -mt-1 -mr-1"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  )}
                </div>

                {/* 4. Thanh Progress Bar (Chạy rút gọn dần) */}
                {t.type !== "loading" && (
                  <div className="w-full h-1 bg-gray-100 mt-1">
                    <div
                      className="h-full toast-progress-bar"
                      style={{
                        backgroundColor:
                          t.type === "success" ? "#10B981" : // Xanh
                          t.type === "error" ? "#EF4444" :   // Đỏ
                          "#3B82F6",                         // Mặc định Xanh dương
                        animationDuration: `${t.duration || 4000}ms`,
                      }}
                    />
                  </div>
                )}
              </div>
            )}
          </ToastBar>
        )}
      </Toaster>
    </>
  );
}