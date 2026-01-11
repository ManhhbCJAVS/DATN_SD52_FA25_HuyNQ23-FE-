import { Button } from "@/components/ui/button/Button";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { PATH } from "@/routers/routePaths";
import { Eye } from "lucide-react";
import { Link } from "react-router-dom";
// [THAY ĐỔI]: Sử dụng icon NotebookPen thay cho Edit

interface ActionProps {
    id: number;
}

export function ActionCell({ id }: ActionProps) {
    // Tạo URL đích: ví dụ "/products/15"
    return (
        // Sử dụng justify-start để căn icon sang trái, thẳng hàng với header cột
        <div className="flex items-center justify-start">
            <TooltipProvider>
                <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="
                                group
                                h-8 w-8              /* Kích thước chuẩn gọn gàng */
                                rounded-md           /* [SỬA]: Hình vuông bo góc nhẹ (chuẩn shadcn) */
                                
                                border border-slate-200 /* [SỬA]: Viền xám nhẹ mặc định */
                                bg-white             /* Nền trắng */
                                text-slate-500       /* Màu icon mặc định */
                                shadow-sm            /* Bóng nhẹ tạo độ nổi 3D rất thấp */

                                transition-all duration-200 /* Hiệu ứng chuyển màu mượt */

                                /* [Hiệu ứng Hover: Chỉ đổi màu viền và nền, KHÔNG phóng to] */
                                hover:border-blue-400   /* Viền chuyển xanh khi hover */
                                hover:bg-blue-50        /* Nền chuyển xanh nhạt */
                                hover:text-blue-600     /* Icon đậm lên */
                            "
                        >
                            <Link
                                to={PATH.VARIANT.LIST(id)}
                                onClick={(e) => {
                                    // [QUAN TRỌNG]: Ngăn click lan ra ngoài làm kích hoạt checkbox của dòng
                                    e.stopPropagation();
                                }}
                            >
                                {/* Bạn có thể đổi Eye thành NotebookPen nếu muốn biểu tượng 'Sửa' */}
                                <Eye className="h-4 w-4" />
                            </Link>
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="bg-slate-900 text-white text-xs border-none">
                        Xem & Sửa biến thể
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        </div>
    );
}