// src/features/product/data/product.mock.ts

import { PRODUCT_STATUS } from "./constants/product.const";
import { IProductResponse } from "./types/IProd.type";

// Hàm helper để tạo JSON String cho mô tả (giả lập Rich Text Editor lưu xuống DB)
const createDesc = (
    general: string,
    features: string[],
    specs: string,
    notes: string = "",
    care: string = ""
) => {
    return JSON.stringify({
        general,
        features,
        specs,
        notes,
        care
    });
};

export const MOCK_PRODUCTS_DATA: IProductResponse[] = [
    {
        id: 1,
        code: "PRDPRDPRD-NIK000010010010011000010010010011000010010010011E-000010010010011",
        name: "Giày Chạy Bộ Nike Air Zoom Pegasus 40 Nam",
        // Test Highlight: "Chạy Bộ" (Blue) & "Air Zoom" (Amber)
        sportTypeName: "Chạy Bộ",
        midSoleName: "Air Zoom",

        brandName: "NiNikeNikeNikeNikeNikeNikeNikeNikeke", // Có icon
        collarName: "Low-Top",
        genderName: "Nam",
        originName: "Vietnam",

        // Test Material Cell: Tách chuỗi bằng dấu |
        materialName: "Engineered MeshEngineered MeshEngineered MeshEngineered Mesh | Rubber Waffle",

        status: PRODUCT_STATUS.ACTIVE,
        createdAt: "15-01-2024 14:30:00",

        // Giả lập 12 biến thể (Size/Màu)
        variantResponses: Array(12).fill({ id: 1, sku: "VAR-1" }),

        // Test Description Popover: Dữ liệu đầy đủ
        description: createDesc(
            "Dòng giày chạy bộ đường trường huyền thoại với khả năng phản hồi năng lượng tuyệt vời.",
            [
                "Công nghệ đệm Air Zoom kép (Gót & Mũi)",
                "Vải Mesh thoáng khí đa chiều",
                "Form ôm chân, hỗ trợ bàn chân bẹt"
            ],
            "Trọng lượng: 280g, Drop: 10mm",
            "Form ôm, nên tăng 0.5 size so với giày thường.",
            "Tránh ngâm nước quá lâu."
        )
    },
    {
        id: 2,
        code: "PRD-ADIDAS-002",
        name: "Giày Thể Thao Adidas Ultraboost Light",
        sportTypeName: "Thể Thao",
        midSoleName: "Boost", // Highlight Amber

        brandName: "Adidas", // Có icon
        collarName: "Low-Top",
        genderName: "Unisex",
        originName: "China",

        materialName: "Primeknit+ Textile | Continental Rubber",

        status: PRODUCT_STATUS.INACTIVE, // Test Switch tắt
        createdAt: "20-02-2024 09:15:00",

        variantResponses: Array(5).fill({ id: 2 }),

        description: createDesc(
            "Đôi Ultraboost nhẹ nhất từ trước đến nay với vật liệu Boost Light mới.",
            [
                "Đệm Boost Light nhẹ hơn 30%",
                "Đế ngoài Continental bám đường tốt",
                "Thân thiện với môi trường"
            ],
            "Trọng lượng: 290g"
        )
    },
    {
        id: 3,
        code: "PRD-JORDAN-003",
        name: "Giày Bóng Rổ Jordan One Take 4",
        sportTypeName: "Bóng Rổ",
        midSoleName: "React Foam", // Highlight Amber

        brandName: "Jordan", // Có icon
        collarName: "Mid-Top",
        genderName: "Nam",
        originName: "Indonesia",

        materialName: "Synthetic Leather | Herringbone Rubber",

        status: PRODUCT_STATUS.ACTIVE,
        createdAt: "10-03-2024 18:00:00",

        variantResponses: Array(8).fill({ id: 3 }),

        description: createDesc(
            "Cảm hứng từ lối chơi tốc độ của Russell Westbrook.",
            [
                "Đệm React hoàn trả năng lượng",
                "Thiết kế đế bao bọc mũi giày",
                "Hỗ trợ đổi hướng đột ngột"
            ],
            "Dành cho sân Indoor và Outdoor"
        )
    },
    {
        id: 4,
        code: "PRD-UNKNOWN-004",
        name: "Giày Sneaker Biti's Hunter Street",
        sportTypeName: "Sneaker",
        midSoleName: "LiteFlex",

        brandName: "Biti's", // Test: Brand này chưa có trong map icon -> Hiện icon mặc định (?)
        collarName: "Low-Top",
        genderName: "Nữ",
        originName: "Vietnam",

        // Test Material: Không có dấu | -> Sẽ hiển thị dòng 2 là "Tiêu chuẩn"
        materialName: "Canvas",

        status: PRODUCT_STATUS.ACTIVE,
        createdAt: "05-04-2024 10:00:00",

        variantResponses: [], // Test: 0 biến thể

        description: createDesc(
            "Dòng giày đường phố văn hóa Việt.",
            ["Đế LiteFlex nhẹ êm", "Vải Canvas bền bỉ"],
            ""
        )
    },
    {
        id: 5,
        code: "PRD-PUMA-005",
        name: "Giày Chạy Bộ Puma Velocity Nitro 2",
        sportTypeName: "Chạy Bộ",
        midSoleName: "Nitro Foam",

        brandName: "Puma",
        collarName: "Low-Top",
        genderName: "Nam",
        originName: "Vietnam",

        materialName: "Engineered Mesh | Pumagrip",

        status: PRODUCT_STATUS.ACTIVE,
        createdAt: "12-04-2024 08:30:00",

        variantResponses: Array(3).fill({}),

        // Test Description: Chuỗi thường (không phải JSON) -> Fallback về hiển thị text thường
        description: "Đây là mô tả dạng text thường cũ, chưa chuyển sang định dạng JSON mới. Hệ thống vẫn phải hiển thị được nó mà không lỗi."
    }
];