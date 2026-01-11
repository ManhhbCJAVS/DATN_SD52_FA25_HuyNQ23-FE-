(*) "react-router-dom"
    2. Các thành phần
        - createBrowserRouter: Hàm định nghĩa danh sách các tuyến đường (routes) bằng array object.
        - RouterProvider: Component cung cấp router cho toàn bộ ứng dụng (giống Context Provider).
        - Outlet: (Cực kỳ quan trọng) Là "cái lỗ" để component cha hiển thị component con tương ứng với URL.
        - Link / NavLink: Thay thế thẻ <a>. Dùng để chuyển trang mà không reload.
        - useNavigate: Hook để chuyển trang bằng code (ví dụ: sau khi login xong thì chuyển hướng).
        - useParams: Hook để lấy tham số trên URL (ví dụ: id sản phẩm).

    3. Cấu trúc đề xuất
        src/
        ├── routes/
        │   ├── index.tsx          (File cấu hình chính)
        │   ├── ProtectedRoute.tsx (Component bảo vệ)
        ├── layouts/
        │   ├── AdminLayout.tsx    (Sidebar + Header cho Admin)
        │   ├── ClientLayout.tsx   (Navbar + Footer cho Khách)
    
    4. Nội dung thay đổi hiển thị (Sử dụng Outlet) trong layouts (admin/client).
    5. Protected Route 
        - K.tra quyền hạn thông qua AuthContext (useAuth). 
            // src/routes/ProtectedRoute.tsx
            import { Navigate, Outlet } from 'react-router-dom';
            import { useAuth } from '../hooks/useAuth';

            export const ProtectedRoute = () => {
            const { isAuthenticated, isLoading } = useAuth();

            if (isLoading) return <div>Loading...</div>;

            // Nếu chưa login, đá về trang login
            // replace: true để user không back lại được trang này
            return isAuthenticated ? <Outlet /> : <Navigate to="/auth/login" replace />;
            };
    
    6. Cấu hình Router
        // src/routes/index.tsx
        import { createBrowserRouter } from 'react-router-dom';
        import { AdminLayout } from '../layouts/AdminLayout';
        import { ClientLayout } from '../layouts/ClientLayout';
        import { ProtectedRoute } from './ProtectedRoute';
        // Import các pages... (Nên dùng Lazy Loading cho thực tế, nhưng ở đây viết thường cho dễ hiểu)
        import HomePage from '../pages/client/Home';
        import ProductDetail from '../pages/client/ProductDetail';
        import Dashboard from '../pages/admin/Dashboard';
        import Login from '../pages/auth/Login';

        export const router = createBrowserRouter([
        // 1. Nhánh Client (Public)
        {
            path: '/',
            element: <ClientLayout />,
            children: [
            { index: true, element: <HomePage /> }, // path: "/"
            { path: 'product/:id', element: <ProductDetail /> }, // Dynamic Route
            ],
        },

        // 2. Nhánh Auth (Không có layout chung hoặc layout riêng)
        {
            path: '/auth/login',
            element: <Login />,
        },

        // 3. Nhánh Admin (Protected - Cần đăng nhập)
        {
            path: '/admin',
            element: <ProtectedRoute />, // Bọc lớp bảo vệ
            children: [
            {
                element: <AdminLayout />, // Nếu qua được bảo vệ thì vào Layout
                children: [
                { path: 'dashboard', element: <Dashboard /> }, // path: "/admin/dashboard"
                { path: 'products', element: <div>Admin Products</div> },
                ],
            },
            ],
        },
        
        // 4. Xử lý 404 Not Found
        {
            path: '*',
            element: <div>404 Not Found</div>
        }
        ]);




    

