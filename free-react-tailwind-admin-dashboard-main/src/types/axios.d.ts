// src/types/axios.d.ts
// 1. Dùng 'import type' và chỉ lấy những gì cần dùng (AxiosRequestConfig)
// -> Fix lỗi: 'axios' is defined but never used
import 'axios';

// Mở rộng module axios
declare module 'axios' {
  export interface AxiosInstance {
    // Định nghĩa lại hàm get: Trả về Promise<T> thay vì Promise<AxiosResponse<T>>
    // Vì interceptor của bạn đã bóc vỏ AxiosResponse rồi.

    // 2. Thay 'any' bằng 'unknown'
    // -> Fix lỗi: Unexpected any. Specify a different type.

    // get<T = unknown>: Mặc định trả về unknown nếu không truyền Generic, bắt buộc dev phải define type.
    get<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T>;

    delete<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T>;

    head<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T>;

    // data?: unknown: Cho phép truyền vào object bất kỳ (body request), nhưng an toàn hơn any.
    post<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T>;

    put<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T>;

    patch<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T>;
  }
}