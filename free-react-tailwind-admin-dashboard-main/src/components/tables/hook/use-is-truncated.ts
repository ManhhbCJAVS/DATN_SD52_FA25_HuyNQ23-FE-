// src/hooks/use-is-truncated.ts
import { useLayoutEffect, useState } from "react";

// SỬA: Thêm <T extends HTMLElement> và cho phép T | null
export const useIsTruncated = <T extends HTMLElement>(ref: React.RefObject<T | null>, content: any) => {
    const [isTruncated, setIsTruncated] = useState(false);

    useLayoutEffect(() => {
        const element = ref.current;
        if (!element) return;

        const checkTruncate = () => {
            // SỬA NHỎ: Dùng Math.ceil để so sánh chính xác hơn với các trình duyệt render pixel lẻ
            setIsTruncated(element.scrollWidth > Math.ceil(element.clientWidth));
        };

        checkTruncate();

        window.addEventListener("resize", checkTruncate);
        return () => window.removeEventListener("resize", checkTruncate);
    }, [ref, content]);

    return isTruncated;
};