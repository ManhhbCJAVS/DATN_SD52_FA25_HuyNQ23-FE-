// src/hooks/useFlashMessage.ts
import { useUiStore } from '@/stores/ui.store'; // Import store vừa tạo
import { useEffect, useRef } from 'react';
import toast from 'react-hot-toast';

export const useFlashMessage = () => {
    console.log('re-render: useFlashMessage');
    const { flashMessage, clearFlashMessage } = useUiStore();

    // Dùng useRef để lưu lại ID của tin nhắn đã hiển thị gần nhất
    // useRef không gây re-render khi giá trị thay đổi
    const displayedToastId = useRef<number | null>(null);

    useEffect(() => {
        console.log('re-render: useFlashMessage useEffect');
        // Chỉ hiển thị nếu có tin nhắn VÀ tin nhắn đó chưa từng được hiển thị (check ID)
        if (flashMessage && flashMessage.id !== displayedToastId.current) {
            const { message, type } = flashMessage;
            // Đánh dấu là đã hiển thị ID này rồi
            displayedToastId.current = flashMessage.id;
            // Hiển thị toast dựa theo type
            switch (type) {
                case 'success':
                    toast.success(message);
                    break;
                case 'error':
                    toast.error(message);
                    break;
                case 'warning':
                    toast(message, { icon: '⚠️' });
                    break;
                default:
                    toast(message);
            }

            // QUAN TRỌNG: Xóa tin nhắn ngay sau khi hiện để không bị hiện lại
            clearFlashMessage();
        }
    }, [flashMessage, clearFlashMessage]);
};