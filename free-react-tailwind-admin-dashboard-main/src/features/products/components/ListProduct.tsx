// src/pages/ProductPage.tsx
import { DataTable } from "@/components/tables/DataTable";
import { memo, useMemo } from "react";
import { getColumns } from "../components/tables/columns";
import { IProductResponse } from "../types/IProd.type";
import { useWhyDidYouRender } from "./useWhyDidYouRender";

// 1. Định nghĩa Props đầu vào rõ ràng
interface ListProductProps {
    // Dữ liệu hiển thị
    data: IProductResponse[];
    isLoading: boolean;
    isError: boolean;
}

// 2. Đổi export default function thành const rồi export sau
const ListProduct = ({
    data,
    isLoading,
    isError,
}: ListProductProps) => {
    console.log("re-render: ListProduct");

    // --- [THÊM MỚI] THEO DÕI COMPONENT NÀY ---
    useWhyDidYouRender("ListProduct", {
        props_data: data,           // Quan trọng nhất: xem data có đổi tham chiếu không
        props_isLoading: isLoading, // Xem loading có đổi không
        props_isError: isError      // Xem lỗi có đổi không
    });

    const columns = useMemo(() => getColumns(), []);

    return (
        <DataTable
            columns={columns}
            data={data}
            getRowId={(row) => row.id.toString()}
            enableSorting={true}
            isError={isError}
            isLoading={isLoading}
        />
    );
};

// 3. Áp dụng memo
// React sẽ so sánh: data cũ vs data mới. Nếu giống nhau -> Không render lại.
export default memo(ListProduct);