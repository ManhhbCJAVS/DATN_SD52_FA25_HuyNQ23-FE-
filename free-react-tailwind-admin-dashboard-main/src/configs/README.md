1. Cấu hình axios
    (*) baseUrl (string)
        - Địa chỉ api chung phía BE. 
        - Có 2 phía : nên nghĩ cần factory.
            + Admin: /admin
            + Client: /

    (*) url (string)
        - Đường dẫn cụ thể (endpoint) nối tiếp sau baseURL.
        - Ví dụ: '/users/profile'.

        1. Sử dụng: Nên để làm tham số? 
        2. Thắc mắc là nên kết hợp nó với router như nào? 

    (*) header
        - Nơi chứa meta-data (thông tin phụ) gửi kèm request.
        - Thường dùng:
            + Authorization: Chứa Bearer Token.
            + Content-Type: Định dạng dữ liệu gửi lên (thường là application/json hoặc multipart/form-data khi upload ảnh).
    
gắn accessToken vào header
xử lý lỗi global
refresh token tự động khi 401


Trừu tượng hóa HTTP client: đổi client ở 1 chỗ là đủ 
    - Đừng gọi axios.post(...) khắp component. Tạo một “HTTP wrapper” (ví dụ src/utils/http.ts) — nơi cấu hình baseURL, interceptors (gắn token), xử lý lỗi chung — và dùng instance này trong services.

React Query: có nhiều tính năng nên tìm hiểu 
    - Caching (bộ nhớ đệm thông minh) / Background Refetching (tự fetch lại khi cần) / Stale-While-Revalidate (Dữ liệu tươi nhưng vẫn update nền) / Query Key (khóa định danh dữ liệu)
    - Lưu ý: 
            + React Query không gửi request. Axios mới là thứ gửi request.
            + React Query chỉ “QUẢN LÝ” request do Axios gửi.

        import { useQuery } from '@tanstack/react-query';

    const fetchUser = () => axios.get('/api/user').then(res => res.data);

    const UserProfile = () => {
    const { data, isLoading, error } = useQuery(['user'], fetchUser);

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>Error!</p>;

    return <div>{data.name}</div>;
    };
