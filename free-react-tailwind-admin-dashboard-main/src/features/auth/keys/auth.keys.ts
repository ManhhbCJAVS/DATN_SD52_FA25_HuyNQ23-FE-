/** auth.keys.ts
 * @description
 * Định nghĩa toàn bộ Query Keys của dự án tại đây: 
 *  + Định danh duy nhất (Unique Identity)
 *  + Phân cấp (Hierarchical Cache)
 * 
 * Giúp thống nhất key giữa lúc Fetch (useQuery) và lúc Invalidate (useMutation).
 */

const ADMIN_BASE_KEYS = ['admin', 'auth'] as const;

export const authKeys = {
    AUTH_ADMIN: {
        ALL: ADMIN_BASE_KEYS,
        // 2. Sử dụng biến gốc thay vì gọi lại authKeys
        ME: () => [...ADMIN_BASE_KEYS, 'me'] as const,
        LOGIN: [...ADMIN_BASE_KEYS, 'login'] as const,
    },
} as const;
