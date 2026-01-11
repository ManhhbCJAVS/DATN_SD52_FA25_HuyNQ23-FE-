import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/tables/DropdownMenu"
import { Button } from "@/components/ui/button/Button"
import { cn } from "@/lib/utils"
import { Column } from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ChevronsUpDown, EyeOff, X } from "lucide-react"

interface DataTableColumnHeaderProps<TData, TValue>
    extends React.HTMLAttributes<HTMLDivElement> {
    column: Column<TData, TValue>
    title: string
    /** Bật tính năng sắp xếp (Mặc định: false) */
    enableSorting?: boolean
    /** Bật tính năng ẩn cột (Mặc định: false) */
    enableHiding?: boolean
}

export function DataTableColumnHeader<TData, TValue>({
    column,
    title,
    className,
    // [CẤU HÌNH MẶC ĐỊNH]: False theo yêu cầu của bạn
    enableSorting = false,
    enableHiding = false,
}: DataTableColumnHeaderProps<TData, TValue>) {

    // 1. Nếu KHÔNG bật tính năng nào -> Render Text thuần (cho nhẹ DOM)
    if (!enableSorting && !enableHiding) {
        return (
            <div className={cn("text-sm font-bold text-gray-700 dark:text-gray-200", className)}>
                {title}
            </div>
        )
    }

    // 2. Nếu có tính năng -> Render Dropdown
    return (
        <div className={cn("flex items-center space-x-2", className)}>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="ghost"
                        size="sm"
                        className={cn(
                            "-ml-3 h-8 data-[state=open]:bg-blue-50 data-[state=open]:text-blue-700 data-[state=open]:border-blue-200",
                            "hover:bg-slate-100 hover:border-slate-300 border border-transparent"
                        )}
                    >
                        <span className="text-sm font-bold text-gray-700 dark:text-gray-200">{title}</span>
                        {/* Chỉ hiện Icon Sort nếu tính năng Sorting được bật */}
                        {enableSorting && (
                            column.getIsSorted() === "desc" ? (
                                <ArrowDown className="ml-2 h-4 w-4" />
                            ) : column.getIsSorted() === "asc" ? (
                                <ArrowUp className="ml-2 h-4 w-4" />
                            ) : (
                                <ChevronsUpDown className="ml-2 h-4 w-4" />
                            )
                        )}
                    </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="start">
                    {/* Render Menu Sắp xếp nếu enableSorting = true */}
                    {enableSorting && (
                        <>
                            <DropdownMenuItem onClick={() => column.toggleSorting(false)}>
                                <ArrowUp className="mr-2 h-3.5 w-3.5 text-muted-foreground/70" />
                                Tăng dần
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => column.toggleSorting(true)}>
                                <ArrowDown className="mr-2 h-3.5 w-3.5 text-muted-foreground/70" />
                                Giảm dần
                            </DropdownMenuItem>
                            <DropdownMenuItem
                                onClick={() => column.clearSorting()}
                                disabled={!column.getIsSorted()}
                                className={cn(!column.getIsSorted() && "opacity-50 cursor-not-allowed")}
                            >
                                <X className="mr-2 h-3.5 w-3.5 text-muted-foreground/70" />
                                Hủy sắp xếp
                            </DropdownMenuItem>
                        </>
                    )}

                    {/* Dấu gạch ngang phân cách nếu có cả 2 tính năng */}
                    {enableSorting && enableHiding && <DropdownMenuSeparator />}

                    {/* Render Menu Ẩn cột nếu enableHiding = true */}
                    {enableHiding && (
                        <DropdownMenuItem onClick={() => column.toggleVisibility(false)}>
                            <EyeOff className="mr-2 h-3.5 w-3.5 text-muted-foreground/70" />
                            Ẩn cột
                        </DropdownMenuItem>
                    )}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}