(*) Structure: 
    Type / Interface: 
        - Kiểu dữ liệu (Request/Response).

    Service (gọi API / logic): 
        - Logic request
        - Chứa logic gọi API (fetch, axios).

    Hook: 
        - Hook chứa logic xử lý dữ liệu sản phẩm: gọi API, loading, error. (Logic UI)

    Component: 
        - Component (từng thành phần) trên UI (giao diện).
    Page: 
        - Trang hoàn chỉnh chứa tất cả components.

(*) Rules
    <feature>.<layer>.ts
        + feature = product (module sản phẩm)
        + layer (vai trò) = service (xử lý logic, gọi API, nghiệp vụ)
        => <entity>.<responsibility>.extension
        + vd: product.service.ts / useProduct.ts / ProductCard.tsx
