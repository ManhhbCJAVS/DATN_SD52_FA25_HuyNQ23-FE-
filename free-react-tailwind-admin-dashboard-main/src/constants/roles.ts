export const ROLES = {
    ADMIN: "ADMIN", // => điều hướng (direct) : trang quản trị
    EMPLOYEE: "EMPLOYEE", // => điều hướng (direct) : trang bán hàng
    CLIENT: "CLIENT", // => điều hướng (direct) : trang khách hàng
} as const;

export type UserRole = (typeof ROLES)[keyof typeof ROLES];