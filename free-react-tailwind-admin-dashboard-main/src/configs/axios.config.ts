import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import { toast } from 'react-hot-toast';
import { ApiErrorResponse } from '../types';
/**
 * @file axiosInstance.ts
 * @description Cấu hình Axios instance chung cho toàn bộ dự án.
 * Bao gồm: Base URL, Timeout, Interceptors cho Request và Response.
 */

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/backoffice/';

// 1. Cấu hình cơ bản (Basic Configuration)
const axiosInstance: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  withCredentials: true, // gửi cookie + credentials
  headers: {
    'Content-Type': 'application/json', // Cho server biết phần body là loại gì (JSON, form, …).
  },
});

// const response = await api.get("/products", { params });
// axios tự stringify params, ví dụ { page: 1, limit: 10 } → /products?page=1&limit=10

/**
 * @description Can thiệp vào response ngay khi nhận được từ server.
 * @why 
 * 1. Unwrap data: Giúp component nhận trực tiếp data thay vì phải gọi response.data.data
 * 2. Global Error Handling: Xử lý các lỗi chung (401, 403, 500) tại một nơi duy nhất.
 */
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    // Trả về data trực tiếp, bỏ qua wrapper của axios (status, headers...) nếu không cần
    return response.data;
    // data: { // <-- Nó nhét JSON của Backend vào đây
    // "status": 200,
    // "message": "Lấy thông tin thành công",
    // "data": { "id": 1, "name": "Nguyễn Văn A" }
    // }
  },
  async (error: AxiosError<ApiErrorResponse>) => {
    handleGlobalError(error);
    return Promise.reject(error);
  }
);

/**
 * @function handleGlobalError
 * @description Hàm xử lý lỗi chung cho toàn bộ ứng dụng.
 * @param error AxiosError
 */
const handleGlobalError = (error: AxiosError<ApiErrorResponse>) => {

  // 1. Lỗi Network (Mất mạng, Server sập hẳn)
  if (!error.response) {
    toast.error('Mất kết nối đến máy chủ. Vui lòng kiểm tra đường truyền.', {
      id: 'network_error', // id giúp tránh spam toast giống nhau liên tục
    });
    return;
  }

  const { status, data } = error.response;
  switch (status) {
    case 400:
      // Case A: Lỗi Validation (Dữ liệu đầu vào sai)
      if (data.validationErrors) {
        // Best Practice: Không toast chi tiết từng field (để form tự handle).
        // Chỉ báo một câu chung chung để user biết cần kiểm tra lại form.
        toast.error('Dữ liệu nhập vào không hợp lệ. Vui lòng kiểm tra lại.', {
          id: 'validation_error',
        });
        // Note: Component gọi API sẽ catch lỗi này để gán error vào React Hook Form
      }
      // Case B: Lỗi Business Logic (VD: Hết hàng, không đủ số dư...)
      else if (data.businessError) {
        toast.error(data.businessError);
      }
      // Case C: Lỗi chung chung khác
      else {
        toast.error(data.messageExceptionType || 'Yêu cầu không hợp lệ.');
      }
      break;

    case 401:
      // Unauthorized: Hết hạn token
      // Dùng id để tránh việc 10 request cùng fail 401 thì hiện 10 cái toast
      toast.error('Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại.', {
        id: 'session_expired',
      });
      // Logic redirect hoặc logout nên xử lý ở đây hoặc dispatch event logout
      break;

    case 403:
      // Forbidden: Không có quyền
      toast.error(data.businessError || 'Bạn không có quyền thực hiện hành động này.', {
        id: 'forbidden_action',
      });
      break;

    case 404:
      // Not found
      toast.error(data.businessError || 'Không tìm thấy tài nguyên yêu cầu.');
      break;

    case 500:
      // Server Error
      // Không nên show message kỹ thuật (NullPointer...) cho user
      toast.error('Lỗi hệ thống. Vui lòng thử lại sau.', {
        id: 'server_error',
      });
      // Dev có thể xem log
      console.error('[Server Error Detail]:', data);
      break;

    default:
      toast.error(data.messageExceptionType || `Lỗi không xác định: ${status}`);
  }
};

export default axiosInstance;