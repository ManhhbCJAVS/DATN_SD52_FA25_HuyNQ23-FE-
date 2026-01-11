## @tanstack/react-table
- Không sinh ra/vẽ thẻ <table>, <tr>, <td> nào cả. 
- Nó chỉ trả về dữ liệu đã được xử lý.
- Thư viện này hoạt động theo mô hình Factory Pattern kết hợp với Hooks.

    #Giải phẫu các thành phần của Library
    Khái niệm cốt lõi khi sử dụng @tanstack/react-table: 

A. useReactTable (Cỗ máy chính)
    - Hook quan trọng nhất. Nó kết nối mọi thứ.
    - Gồm 3 tham số bắt buộc cho hook useReactTable gồm: 

    (*) Tham số đầu vào (Input Parameters)
        1. data (TData[]): 
            - Kiểu dữ liệu: Mảng các Object (Array of Objects/Array<Object>).
            - Vai trò: Đây là "Source of Truth" (Nguồn dữ liệu gốc).
            - Ví dụ: 
                const data = [
                    { id: 1, name: "Áo thun", price: 100 },
                    { id: 2, name: "Quần Jean", price: 200 }
                ]

        2. columns (Định nghĩa Schema - ColumnDef<TData>[]):
            - Kiểu dữ liệu: Mảng các Object định nghĩa Schema.
            - Vai trò: Mapping giữa Dữ liệu thô và Giao diện hiển thị.
            * Các thuộc tính quan trọng trong ColumnDef:
                + accessorKey (String): Tên field trong data để lấy giá trị (VD: "name").
                + header (String | Component): Quy định tiêu đề cột sẽ render cái gì.
                + cell (Function | Component): Quy định ô dữ liệu sẽ render cái gì. Input là giá trị lấy được từ accessorKey.
        
        3. getCoreRowModel (Function):
            Vai trò: Đây là thuật toán xử lý mặc định. Nó bảo thư viện: "Hãy lấy data và columns, map chúng lại với nhau để tạo ra danh sách rows cơ bản". Nếu không có hàm này, thư viện không biết cách xử lý dữ liệu thô.
    (*) Đối tượng đầu ra (Output Instance)
        const table = useReactTable({
            data: data,
            columns: columns,
            getCoreRowModel: getCoreRowModel(), // <--- Bắt buộc
        })
        
        - biến table trả về chứa các phương thức (methods) quan trọng sau để render:
        
        1. table.getHeaderGroups():
            - Trả về: Mảng các nhóm header (thường là mảng lồng nhau nếu có gộp cột).
            - Cấu trúc: Chứa thông tin về các cột (column) và component để render (header).
            - Mục đích: Dùng để render thẻ <thead>.
        
        2. table.getRowModel().rows:
            - Trả về: Mảng các đối tượng Row.
            - Cấu trúc: rows là một mảng các object Row. Mỗi Row chứa:
                + original: Dữ liệu gốc ({ id: 1, name: "A" }).
                + getVisibleCells(): Hàm trả về danh sách các ô (Cell) thuộc dòng đó, khớp với thứ tự columns.
            - Mục đích: Dùng để render thẻ <tbody> và <tr>.
        
    (*) Hàm Helper: flexRender
    Đây là một hàm tiện ích (Utility Function) cực kỳ quan trọng khi render.
        Vấn đề: Trong columns, thuộc tính header hoặc cell có thể là:
            + Một chuỗi String
            + Một React Component
            + Một Callback Function
        => Gọi function đó và truyền Context (dữ liệu của ô hiện tại) vào để nó render ra HTML.


C. Options (Các chức năng cài thêm)
    getCoreRowModel: Module cơ bản (bắt buộc phải có để đọc dòng).
    getSortedRowModel: Module sắp xếp (nếu em muốn sort).
    getPaginationRowModel: Module phân trang (nếu em muốn chia trang).