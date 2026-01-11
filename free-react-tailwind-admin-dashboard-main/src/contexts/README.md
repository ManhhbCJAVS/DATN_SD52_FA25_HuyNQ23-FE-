1.  Intro Context
    1. Context là gì? 
        - Là một cơ chế cho phép "teleport" (Dịch chuyển tức thời) dữ liệu "từ component cha xuống bất kỳ component con,cháu nào" dưới sâu mà không cần phải truyền qua các cấp trung gian (props)
    
    2. Các trường hợp sử dụng thực tế: 
        - Theme (Sáng/Tối)
        - User Authenticaition
        - Ngôn ngữ (i18n)
        - Giả hàng (Shopping Cart State)

    3. Cú pháp: 
        - createContext<T>(defaultValue): Khởi tạo kênh phát sóng.
        - Context.Provider: Component cung cấp giá trị thực tế.
        - useContext(Context) hoặc use(Context) (Mới trong React 19): Hook để lấy giá trị.
    
    4. Cơ chế luồng hoạt động:
        1. Bạn bọc một nhóm component bên trong <MyContext.Provider value={...}>.
        2. Bất kỳ component con nào gọi use(MyContext) sẽ tìm lên trên cây component để thấy Provider gần nhất.
        3. Khi value ở Provider thay đổi (so sánh theo tham chiếu - reference identity), React sẽ bắt buộc tất cả component con đang dùng Context đó phải re-render.
    
    5. Lưu ý quan trọng (Best Practices)
        - Performance: Vì Context kích hoạt re-render, hãy cẩn thận với object value. 
        - Luôn dùng useMemo để ghi nhớ giá trị nếu nó là object hoặc array (7/7.1/7/2)

    6. Cấu trúc đề xuất:
        - src/context/AuthContext (Chứa logic Context)
        - src/hooks/useAuth (Custom hook để consume context - Encapsulation)
    
    7. Under the hood: React xử lý Context như thế nào?
        - Propagation (Lan truyền): 
            Khi value trong Provider thay đổi, React đánh dấu Provider đó là "dirty" (cần cập nhật).

        - Traversal (Duyệt cây): 
            React bắt đầu duyệt xuống các con. Bình thường, nếu component cha render, con cũng render. Nhưng nếu con dùng React.memo, nó sẽ chặn lại.

        - Bypassing (Đi đường tắt): 
            Tuy nhiên, Context có một "đường ưu tiên". Ngay cả khi một component trung gian dùng React.memo để chặn render, React vẫn sẽ tìm thấy các component con bên dưới có đăng ký (subscribe) context đó và ép chúng re-render.
        
        - Dependency Comparison: React sử dụng thuật toán Object.is() để so sánh giá trị cũ và mới của value context. Nếu object memory reference khác nhau -> Re-render. Đó là lý do tại sao useMemo trong ví dụ trên là bắt buộc.

        * Lưu ý: Component cha không cần gọi setState trực tiếp, nhưng nếu value thay đổi, tất cả component con dùng context sẽ re-render.
    
    7.1. Vấn đề: 
        - Nếu value truyền cho Context là object/array. 
        - Thì mỗi lần Component cha chứa:
            const [count, setCount] = useState(0);
            <MyContext.Provider value={{ count }}>
                <Child />
            </MyContext.Provider>
        - render lại, React sẽ thực hiện lại dòng code này. 
        - Vấn đề: Mỗi lần { count } được tạo ra, JavaScript tạo một object hoàn toàn mới trong bộ nhớ.
            // render lần 1
                <MyContext.Provider value={{ count: 0 }} /> // object #1
            // render lần 2
                <MyContext.Provider value={{ count: 0 }} /> // object #2

            => refenrecde khác nhau => Khiến cho các Component con sử dụng Context bắt buộc phải re-render mặc dù không thay đổi.         

    7.2. Giải pháp useMemo 
        - useMemo cho phép React ghi nhớ object/array giữa các render, nếu dependency không thay đổi:
            const value = useMemo(() => ({ count }), [count]);
            <MyContext.Provider value={value}>
            <Child />
            </MyContext.Provider>
        - 
            Lần đầu: value = { count: 0 } → tạo object #1
            Lần render tiếp theo, nếu count vẫn 0 → useMemo trả lại chính object #1
            Reference giữ nguyên → React thấy context value không đổi → Child không re-render
    
    8. Context Hell (Lồng nhau quá sâu):
        // Sai lầm: Khó đọc, vi phạm KISS
            <AuthProvider>
            <ThemeProvider>
                <LocaleProvider>
                <CartProvider>
                    <App />
                </CartProvider>
                </LocaleProvider>
            </ThemeProvider>
            </AuthProvider>
    8.1 Giải pháp
        - Gom nhóm các Provider lại (Composition pattern): 
            const AppProviders = ({ children }: { children: React.ReactNode }) => {
                return (
                    <AuthProvider>
                    <ThemeProvider>
                        <LocaleProvider>
                        <CartProvider>{children}</CartProvider>
                        </LocaleProvider>
                    </ThemeProvider>
                    </AuthProvider>
                );
                };

                // Sử dụng
                <AppProviders>
                    <App />
                </AppProviders>

        - Hoặc chỉ bọc Provider ở nơi thực sự cần thiết (ví dụ: CartProvider chỉ bọc phần Client UI, không bọc Admin UI).
            // CartProvider chỉ cần cho Client UI, không cần Admin UI
                <ClientApp>
                    <CartProvider>
                        <ClientPages />
                    </CartProvider>
                </ClientApp>

                <AdminApp>
                    <AdminPages /> // không cần CartProvider
                </AdminApp>


2. React.memo
    - React.memo là một Higher-Order Component (HOC) trong React, được dùng để tối ưu hiệu năng render của các functional component.

    1. Vấn đề cơ bản mà React.memo giải quyết
        - một component nhận props và state từ cha, bất kỳ thay đổi nào ở cha sẽ khiến con re-render, ngay cả khi props truyền xuống không đổi
    2. React.memo ra đời để:
        - Giữ lại kết quả render cũ (memoization) và chỉ render lại component khi props thay đổi theo shallow comparison (so sánh nông) === .
    3. Cú pháp: 
        - React.memo(Component) 
            + trả về một component mới đã được memoized.
            + Khi props không thay đổi, component không re-render.

3. useCallback
    1. Vấn đề cốt lõi:
        - Trong React, mỗi lần component render lại, tất cả function được khai báo bên trong component sẽ được tạo lại, kể cả function không thay đổi logic.
        - bạn pass một function vào child component hoặc dependency của useEffect.
        - Nếu function này thay đổi mỗi render, child component memoized (React.memo) vẫn re-render vì function mới được tạo → mất hiệu quả memoization.
    2. useCallback ra đời để:
        - Giữ lại reference function cũ giữa các render nếu dependency không đổi, giúp tối ưu re-render cho child component hoặc tránh lặp lại effect không cần thiết.

    3. Cú pháp 
        - useCallback(fn, deps) → trả về memoized function.
            + Function chỉ được tạo lại khi một trong các dependency thay đổi.
            + Nếu dependency array rỗng [] → function chỉ tạo 1 lần khi mount.