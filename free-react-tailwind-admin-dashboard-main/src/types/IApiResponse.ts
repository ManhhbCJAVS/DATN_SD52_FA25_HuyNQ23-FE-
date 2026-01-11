/** folder types/
 * @file IApiResponse.ts
 * @description Định nghĩa các interface chuẩn cho response từ Backend.
 * Giúp Frontend thống nhất cách hứng dữ liệu, tránh dùng 'any'.
 */

// Giả sử Spring Boot trả về format chuẩn: { message: "...", data:T, status: 200 }
// Tương ứng với: ResponseData (BE)
export interface IApiResponse<T> {
  status: number;
  message: string;
  data: T;
}


// Tương ứng với: PageResponse (BE)
// = data: T ở trên. 
export interface IPageResponse<T> {
  totalElements: number;
  pageSize: number;
  totalPages: number;
  pageNumber: number; // Lưu ý: Spring Boot thường trả về page bắt đầu từ 0
  content: T[];
}

// Format lỗi chuẩn từ Backend (nếu có)
export interface ApiErrorResponse {
  timestamp: string;
  status: number;
  code: string;                  // VD: "RESOURCE_NOT_FOUND"
  messageExceptionType: string;  // VD: "Lỗi logic nghiệp vụ"
  path: string;

  // Hai trường quan trọng nhất để hiển thị lỗi
  businessError?: string;        // VD: "Sản phẩm không tồn tại với ID: 123"
  validationErrors?: Record<string, string>; // VD: { "email": "Email không đúng định dạng" }
}