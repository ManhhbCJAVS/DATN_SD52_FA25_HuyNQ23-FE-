// src/features/products/components/useWhyDidYouRender.tsx
import { useEffect, useRef } from 'react';

export function useWhyDidYouRender(componentName: string, props: any) {
    const prevProps = useRef(props);

    useEffect(() => {
        if (prevProps.current) {
            const allKeys = Object.keys({ ...prevProps.current, ...props });
            const changesObj: any = {};

            allKeys.forEach((key) => {
                if (prevProps.current[key] !== props[key]) {
                    changesObj[key] = {
                        from: prevProps.current[key],
                        to: props[key],
                    };
                }
            });

            if (Object.keys(changesObj).length > 0) {
                console.group(`[${componentName}] Re-render caused by:`);
                console.table(changesObj); // In ra bảng so sánh chi tiết
                console.groupEnd();
            }
        }
        prevProps.current = props;
    }); // Không có dependency array => Chạy sau MỌI lần render
}