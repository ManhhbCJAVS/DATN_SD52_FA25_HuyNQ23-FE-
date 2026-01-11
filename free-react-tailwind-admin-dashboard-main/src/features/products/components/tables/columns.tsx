// src/components/tables/columns.tsx
import { DataTableColumnHeader } from "@/components/tables/headers/DataTableColumnHeaderProps";
import { ColumnDef } from "@tanstack/react-table";
import { IProductResponse } from "../../types/IProd.type";
import { ActionCell } from "./cells/ActionCell";
import { BrandCell } from "./cells/BrandCell";
import { CreatedAtCell } from "./cells/CreatedAtCell";
import { MaterialCell } from "./cells/MaterialCell";
import { ProductInfoCell } from "./cells/ProductInfoCell";
import { StatusSwitchCell } from "./cells/StatusSwitchCell";
import { VariantsCell } from "./cells/VariantsCell";

// Props mở rộng để truyền callback từ Parent vào columns


// Hàm tạo columns (để nhận callback)
export const getColumns = (): ColumnDef<IProductResponse>[] => [
    {
        accessorKey: "name",
        // [BẬT]: Muốn cột này sắp xếp được -> Truyền enableSorting={true}
        header: ({ column }) => (
            <DataTableColumnHeader
                column={column}
                title="Sản phẩm"
                enableSorting={true} // Bật sắp xếp
                enableHiding={true}  // Bật ẩn cột (nếu muốn)
            />
        ),
        size: 350, // Rộng để hiển thị tên
        cell: ({ row }) => (
            <ProductInfoCell
                name={row.original.name}
                code={row.original.code}
                // image={row.original.image} // Nếu API chưa có ảnh thì để trống component tự xử lý
                sportTypeName={row.original.sportTypeName} // Để tô màu Xanh
                midSoleName={row.original.midSoleName}     // Để tô màu Vàng
                collarName={row.original.collarName}       // Tooltip
                originName={row.original.originName}       // Tooltip
            />
        ),
    },
    {
        accessorKey: "brandName",
        size: 200,
        // [MẶC ĐỊNH]: Không truyền gì -> Tự động tắt Sort/Hide -> Chỉ hiện Text
        header: ({ column }) => (
            <DataTableColumnHeader
                column={column}
                title="Thương hiệu"
                enableSorting={true}
            />
        ),
        cell: ({ row }) => <BrandCell brandName={row.original.brandName} />,
    },
    {
        accessorKey: "materialName",
        size: 250,
        header: ({ column }) => <DataTableColumnHeader column={column} title="Cấu tạo & Chất liệu" />,
        cell: ({ row }) => <MaterialCell materialName={row.original.materialName} />,
    },
    {
        // [CẬP NHẬT 2]: Thêm accessorFn để Table biết sort theo cái gì (Sort theo số lượng biến thể)
        accessorFn: (row) => row.variantResponses?.length || 0,
        id: "variants",
        size: 100,
        // [CẬP NHẬT 3]: Bật UI Sort ở Header
        header: ({ column }) => (
            <DataTableColumnHeader
                column={column}
                title="Biến thể"
                enableSorting={true}
            />
        ),
        cell: ({ row }) => (
            <VariantsCell count={row.original.variantResponses?.length || 0} />
        ),
    },
    {
        accessorKey: "createdAt",
        size: 120,
        // Header vẫn giữ tính năng sort
        header: ({ column }) => (
            <DataTableColumnHeader
                column={column}
                title="Ngày tạo"
                enableSorting={true}
            />
        ),
        // [CẬP NHẬT]: Sử dụng Component mới
        cell: ({ row }) => (
            <CreatedAtCell dateStr={row.original.createdAt} />
        ),
    },
    {
        accessorKey: "status",
        size: 100,
        header: ({ column }) => <DataTableColumnHeader column={column} title="Trạng thái" />,
        cell: ({ row }) => (
            <div className="flex items-center justify-start">
                {/* 3. Chỉ truyền ID và Status */}
                <StatusSwitchCell
                    id={row.original.id}      // Quan trọng: Phải có ID để gọi API
                    status={row.original.status}
                />
            </div>
        ),
    },
    {
        id: "actions",
        size: 100,
        header: ({ column }) => <DataTableColumnHeader column={column} title="Hành động" />,
        cell: ({ row }) => (
            <ActionCell
                id={row.original.id}
            />
        ),
    },
];