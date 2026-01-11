import { useEffect, useState } from 'react';

// Hook này nhận vào một giá trị (value) và thời gian chờ (delay)
function useDebounce<T>(value: T, delay: number): T {
    // 1. Lưu trữ giá trị đã được debounce
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        // 2. Thiết lập một bộ đếm (Timer)
        // Sau khoảng thời gian 'delay', ta mới update debouncedValue
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // 3. CLEANUP FUNCTION (Cực kỳ quan trọng!)
        // Nếu 'value' thay đổi (người dùng gõ thêm phím) TRƯỚC KHI thời gian 'delay' kết thúc,
        // React sẽ chạy hàm này để XÓA bộ đếm cũ đi.
        // -> Điều này giúp hủy bỏ hành động update trước đó.
        return () => {
            clearTimeout(timer);
        };
    }, [value, delay]); // Chỉ chạy lại khi value hoặc delay đổi

    return debouncedValue;
}

export default useDebounce;