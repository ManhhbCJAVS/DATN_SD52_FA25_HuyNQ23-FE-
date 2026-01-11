import { IProductParams } from "../types/IProd.type";

// 1. Định nghĩa trạng thái sản phẩm tại đây (Thay thế cho Enum)
export const PRODUCT_STATUS = {
    ACTIVE: "ACTIVE",
    INACTIVE: "INACTIVE",
} as const;

// (Optional) Tạo type từ constant này để dùng trong Interface nếu muốn chặt chẽ
export type ProductStatusType = keyof typeof PRODUCT_STATUS;

export const DEFAULT_PRODUCT_PARAMS: IProductParams = {
    page: 0,
    size: 10,
    sort: "id,desc",
    disablePaging: false,
    filterParams: [],
};