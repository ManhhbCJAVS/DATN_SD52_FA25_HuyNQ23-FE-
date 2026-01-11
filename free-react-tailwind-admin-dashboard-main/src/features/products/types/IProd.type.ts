// src/features/product/types/product.types.ts

import { IProductVariant } from "@/features/variants/types/IVar.type";

// Tương ứng với: ProductResponse (BE)
export interface IProductResponse {
    id: number;
    code: string;
    name: string;
    description: string;
    status: string; // "ACTIVE" | "INACTIVE" ...
    // Java LocalDateTime trả về String format "dd-MM-yyyy HH:mm:ss"
    createdAt: string;

    // List biến thể
    variantResponses: IProductVariant[];

    // Các thuộc tính phẳng (Flattened attributes)
    brandName: string;
    collarName: string;
    genderName: string;
    materialName: string;
    midSoleName: string;
    sportTypeName: string;
    originName: string;
}


// Tương ứng với: Tham số trong hàm findProducts (BE)
export interface IProductParams {
    disablePaging?: boolean;
    page?: number;  // Spring Boot mặc định: page
    size?: number;  // Spring Boot mặc định: size
    sort?: string;  // Format: "field,asc" hoặc "field,desc" (VD: "id,desc")

    // Mảng các chuỗi filter theo quy tắc SpecificationBuilderService
    // VD: ["name:Laptop", "status:ACTIVE", "price>1000"]
    filterParams?: string[];
}

// Tương ứng với: UpdateProductRequest.java (BE)
export interface IUpdateProductStatusRequest {
    id: number;          // Mapping với: Long id
    status: string;      // Mapping với: ProductStatus status (ACTIVE, INACTIVE...)
}

// [MỚI] Mapping với BE: CreateProductRequest (Dựa trên Controller)
// Bạn cần bổ sung các trường chi tiết dựa trên file Java CreateProductRequest nếu có
export interface ICreateProductRequest {
    productRequest: any; // Thay 'any' bằng interface chi tiết của thông tin sản phẩm
    variants: any[];     // Thay 'any' bằng interface chi tiết của biến thể
}