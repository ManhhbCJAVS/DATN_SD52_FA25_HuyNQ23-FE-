"use client"

import {
    ColumnDef,
    Row,
    RowSelectionState,
    SortingState,
    VisibilityState,
    flexRender,
    getCoreRowModel,
    getExpandedRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table"
import { AlertCircle, ChevronRight, Database, Loader2 } from "lucide-react"
import * as React from "react"

import { Checkbox } from "@/components/tables/CheckBox"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/tables/table"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"



interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[] /** Định nghĩa các cột của bảng */
    data: TData[]
    isError?: boolean
    isLoading?: boolean

    /** Hàm render nội dung chi tiết khi mở rộng dòng (Optional) */
    renderSubComponent?: (row: Row<TData>) => React.ReactNode

    enableSelection?: boolean /** Bật/Tắt cột checkbox chọn dòng (Default: false) */
    enableSorting?: boolean /** Bật/Tắt tính năng sắp xếp (Default: true) */
    /** Callback xử lý các hành động chung (Optional) */
    onActionClick?: (type: 'edit' | 'delete' | 'view', item: TData) => void
    /** Hàm lấy ID duy nhất của dòng (Quan trọng cho selection) */
    getRowId?: (row: TData) => string
}

export function DataTable<TData, TValue>({
    columns,
    data,
    renderSubComponent,
    enableSelection = false,
    enableSorting = true,
    onActionClick,
    getRowId,
    isLoading = false,
    isError = false,
}: DataTableProps<TData, TValue>) {
    // --- STATE QUẢN LÝ CỦA TANSTACK TABLE ---
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
    const [expanded, setExpanded] = React.useState({})
    const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({})

    // --- LOGIC XỬ LÝ CỘT (MEMOIZED) ---
    // Tự động thêm cột Checkbox vào đầu danh sách nếu enableSelection = true
    const finalColumns = React.useMemo(() => {
        if (!enableSelection) return columns

        const selectionColumn: ColumnDef<TData, TValue> = {
            id: "select",
            size: 40,
            header: ({ table }) => (
                // [CẬP NHẬT]: Thêm div bọc để căn giữa tuyệt đối
                <div className="flex w-full justify-center items-center h-full">
                    <Checkbox
                        checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
                        onChange={(e) => table.toggleAllPageRowsSelected(!!e.target.checked)}
                        aria-label="Select all"
                        className="translate-y-[1px]" // Tinh chỉnh nhỏ nếu cần
                    />
                </div>
            ),
            cell: ({ row }) => (
                // [CẬP NHẬT]: Thêm div bọc để căn giữa tuyệt đối
                <div className="flex w-full justify-center items-center h-full">
                    <Checkbox
                        checked={row.getIsSelected()}
                        onChange={(e) => row.toggleSelected(!!e.target.checked)}
                        aria-label="Select row"
                        onClick={(e) => e.stopPropagation()}
                        className="translate-y-[1px]"
                    />
                </div>
            ),
            enableSorting: false,
            enableHiding: false,
        }
        return [selectionColumn, ...columns]
    }, [columns, enableSelection])

    // --- KHỞI TẠO TABLE INSTANCE ---
    const table = useReactTable({
        data,
        columns: finalColumns,
        state: { sorting, columnVisibility, expanded, rowSelection },
        onSortingChange: enableSorting ? setSorting : undefined,
        onColumnVisibilityChange: setColumnVisibility,
        onExpandedChange: setExpanded,
        onRowSelectionChange: setRowSelection,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: enableSorting ? getSortedRowModel() : undefined,
        getExpandedRowModel: getExpandedRowModel(),
        getRowId,
        getRowCanExpand: () => !!renderSubComponent,
        debugTable: false,
    })

    // [ƯU TIÊN 1]: RENDER LOADING STATE
    if (isLoading) {
        return (
            <div className="flex h-[400px] w-full flex-col items-center justify-center gap-4 rounded-md border border-slate-200 bg-slate-50/50">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                <p className="text-sm text-slate-500 font-medium">Đang tải dữ liệu...</p>
            </div>
        )
    }

    // [ƯU TIÊN 2]: RENDER ERROR STATE
    if (isError) {
        return (
            <div className="flex h-[400px] w-full flex-col items-center justify-center gap-4 rounded-md border border-dashed border-red-200 bg-red-50/50 text-center animate-in fade-in-50">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                    <AlertCircle className="h-8 w-8 text-red-500" />
                </div>
                <div className="max-w-[300px]">
                    <h3 className="font-semibold text-lg text-red-700">Đã có lỗi xảy ra</h3>
                    <p className="text-sm text-red-600/80 mt-1">
                        Không thể tải dữ liệu từ máy chủ. Vui lòng thử lại sau hoặc liên hệ kỹ thuật.
                    </p>
                </div>
            </div>
        )
    }

    // --- RENDER: EMPTY STATE ---
    if (data.length === 0) {
        return (
            <div className="flex h-[400px] w-full flex-col items-center justify-center gap-4 rounded-md border border-dashed bg-muted/20 text-center animate-in fade-in-50">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                    <Database className="h-8 w-8 text-muted-foreground/60" />
                </div>
                <div className="max-w-[300px]">
                    <h3 className="font-semibold text-lg text-foreground">Không tìm thấy dữ liệu</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                        Chưa có bản ghi nào. Vui lòng thêm mới hoặc kiểm tra lại bộ lọc.
                    </p>
                </div>
            </div>
        )
    }
    // --- RENDER: MAIN TABLE ---
    return (
        <div className="w-full overflow-hidden rounded-md border border-gray-200 shadow-sm bg-white">
            <div className="relative w-full overflow-auto max-h-[calc(100vh-200px)]">
                <Table className="table-fixed">
                    <TableHeader className="bg-gray-100 dark:bg-muted shadow-sm">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow
                                key={headerGroup.id}
                                className="hover:bg-transparent border-b border-gray-200 !bg-gray-100 dark:!bg-muted"
                            >
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead
                                            key={header.id}
                                            style={{ width: header.getSize(), minWidth: header.column.columnDef.minSize || 100 }}
                                            // [CẬP NHẬT 2]: Điều chỉnh padding cho Header checkbox
                                            className={cn(
                                                "sticky top-0 z-20 bg-gray-100 dark:bg-muted py-3 text-gray-700 font-bold dark:text-gray-200 whitespace-nowrap shadow-[0_1px_0_0_rgba(0,0,0,0.1)]",
                                                header.id === 'select' ? "px-2 pl-3" : "px-4"
                                            )}
                                        >
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(header.column.columnDef.header, header.getContext())}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>

                    <TableBody>
                        {table.getRowModel().rows.map((row, index) => (
                            <React.Fragment key={row.id}>
                                <TableRow
                                    data-state={row.getIsSelected() && "selected"}
                                    className={cn(
                                        "group cursor-pointer transition-colors border-b border-gray-200 last:border-0",
                                        index % 2 !== 0
                                            ? "bg-slate-100 dark:bg-slate-800/60"
                                            : "bg-white dark:bg-background",
                                        "hover:bg-blue-100 dark:hover:bg-blue-900/40",
                                        "data-[state=selected]:bg-blue-200 dark:data-[state=selected]:bg-blue-800",
                                        row.getIsExpanded() && "bg-blue-50 border-b-0 dark:bg-muted/50"
                                    )}
                                    onClick={(e) => {
                                        if (enableSelection) {
                                            const target = e.target as HTMLElement
                                            if (target.tagName !== 'BUTTON' && target.tagName !== 'A' && target.tagName !== 'INPUT') {
                                                row.toggleSelected(!row.getIsSelected())
                                            }
                                        }
                                    }}
                                >
                                    {row.getVisibleCells().map((cell, index) => {
                                        const isContentStartColumn = enableSelection ? index === 1 : index === 0

                                        return (
                                            <TableCell
                                                key={cell.id}
                                                style={{ width: cell.column.getSize() }}
                                                className={cn(
                                                    "py-3 align-middle text-gray-700 dark:text-gray-200",
                                                    cell.column.id === 'select' ? "px-2 pl-3" : "px-4"
                                                )}
                                            >
                                                <div className="flex items-center gap-2 max-w-full">
                                                    {/* [SỬA TẠI ĐÂY]: Chỉ render khối này nếu có truyền renderSubComponent vào DataTable */}
                                                    {isContentStartColumn && renderSubComponent && (
                                                        <div className={cn("flex h-5 w-5 shrink-0 items-center justify-center", !row.getCanExpand() && "invisible")}>
                                                            {row.getCanExpand() && (
                                                                <button
                                                                    onClick={(e) => { e.stopPropagation(); row.toggleExpanded() }}
                                                                    className={cn("rounded-sm p-0.5 hover:bg-gray-300 transition-transform duration-200", row.getIsExpanded() && "rotate-90")}
                                                                >
                                                                    <ChevronRight className="h-4 w-4 text-gray-600" />
                                                                </button>
                                                            )}
                                                        </div>
                                                    )}

                                                    <div className="flex-1 min-w-0">
                                                        <CellWithTooltip>
                                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                                        </CellWithTooltip>
                                                    </div>
                                                </div>
                                            </TableCell>
                                        )
                                    })}
                                </TableRow>

                                {row.getIsExpanded() && renderSubComponent && (
                                    <TableRow className="bg-gray-50 hover:bg-gray-50 dark:bg-muted/50">
                                        <TableCell colSpan={row.getVisibleCells().length} className="p-0 border-b">
                                            <div className="w-full overflow-hidden animate-in slide-in-from-top-2 duration-200">
                                                {renderSubComponent(row)}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </React.Fragment>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}

const CellWithTooltip = ({ children }: { children: React.ReactNode }) => {
    if (React.isValidElement(children) && children.type !== React.Fragment) {
        return children;
    }

    return (
        <TooltipProvider>
            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <div className="truncate text-sm cursor-default">
                        {children}
                    </div>
                </TooltipTrigger>
                <TooltipContent side="top" align="start" className="max-w-[300px] break-words shadow-md">
                    {children}
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
}