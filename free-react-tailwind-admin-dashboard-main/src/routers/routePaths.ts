export const PATH = {
    POS: "/pos",
    ADMIN: {
        DASHBOARD: "/dashboard",
    },
    AUTH: {
        LOGIN: "/login",
        REGISTER: "/register",
        GET_ME: "/me",
        REFRESH: "/refresh",
        LOGOUT: "/logout",
        FORGOT_PASSWORD: "/forgot-password",
        CHANGE_PASSWORD: "/change-password",
    },
    EMPLOYEES: {
        GET_ALL: "/employees",
        GET_BY_ID: (id: string) => `/employees/${id}`,
        UPDATE: (id: string) => `/employees/${id}`,
        CREATE: "/employees",
    },
    PRODUCT: {
        LIST: "/products",
    },
    VARIANT: {
        PATTERN: "products/:id",
        LIST: (id: string | number) => `/products/${id}`, // Đây là Function
    },
    ORDER: {
        LIST: "/orders",
        DETAIL: (id: string = ':id') => `/orders/${id}`,
        CREATE: "/orders",
        UPDATE: (id: string) => `/orders/${id}`,
    }
} as const;


/*
  Có 3 loại path chính bạn cần nắm:
    1. Static Path (Đường dẫn tĩnh)
        - Là đường dẫn cố định, chính xác từng chữ.
        - Ví dụ: path: "/login" => khớp: domain.com/login.

    2. Dynamic Path / Params (Đường dẫn động)
        - Là đường dẫn có chứa "biến số", bắt đầu bằng dấu hai chấm :.
        - Ví dụ: path: "/products/:id" => khớp: domain.com/products/1, domain.com/products/abc

    3. Relative Path vs Absolute Path (Trong Nested Routes)
        - Đây là phần quan trọng khi dùng children.
        - Absolute (Tuyệt đối): Bắt đầu bằng /. Router sẽ tính từ gốc tên miền.
        - Relative (Tương đối): KHÔNG bắt đầu bằng /. Router sẽ nối tiếp vào đường dẫn của cha nó.
        - Ví dụ: 
            {
            path: "/admin", // Cha
            children: [
                { path: "dashboard", ... } // Con (Relative) -> URL: /admin/dashboard
              ]
            }

*/