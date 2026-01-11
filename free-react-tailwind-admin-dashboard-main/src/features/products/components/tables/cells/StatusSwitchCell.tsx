import Switch from "@/components/form/switch/Switch";
import { PRODUCT_STATUS } from "@/features/products/constants/product.const";
import { prodService } from "@/features/products/services/prod.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { memo, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useWhyDidYouRender } from "../../useWhyDidYouRender";

/**
 * ============================================================================
 * 🧩 COMPONENT: StatusSwitchCell (Nút Bật/Tắt Trạng Thái Trong Bảng)
 * ============================================================================
 * * 🎯 MỤC ĐÍCH (GOAL):
 * - Hiển thị và thay đổi trạng thái (Active/Inactive) của một sản phẩm cụ thể.
 * - Áp dụng mô hình "Optimistic UI" (Phản hồi tức thì) để tạo cảm giác mượt mà.
 * * * ⚙️ CƠ CHẾ HOẠT ĐỘNG (MECHANISM):
 * - 1. MOUNTING 📥: Khởi tạo state `localChecked` dựa trên props `status` từ Server.
 * ⚠️ LƯU Ý: Nếu bảng có 10 dòng, component này sẽ được khởi tạo 10 lần -> Log 10 lần.
 * - 2. INTERACTION ⚡: Khi user click:
 * + Cập nhật UI ngay lập tức (setState).
 * + Gọi API ngầm (Mutation).
 * + Nếu API lỗi -> Revert (Hoàn tác) lại UI cũ.
 * - 3. SYNCING 🔄: Nếu dữ liệu Server thay đổi (do người khác sửa), `useEffect` sẽ 
 * đồng bộ lại `localChecked` để khớp với Server.
 * * * ⚠️ TÁC ĐỘNG HIỆU NĂNG (PERFORMANCE):
 * - Sử dụng `React.memo` để chặn re-render không cần thiết khi Parent (DataTable) render lại.
 * - Chỉ render lại khi: `id` thay đổi hoặc `status` thay đổi.
 * * * 📝 HƯỚNG DẪN SỬ DỤNG (USAGE):
 * // Dùng trong column definition của TanStack Table
 * cell: ({ row }) => <StatusSwitchCell id={row.original.id} status={row.original.status} />
 * ============================================================================
 */

// 📥 Props đầu vào tối giản
interface StatusProps {
    id: number;
    status: string;
}

function StatusSwitchCellComponent({ id, status }: StatusProps) {
    // ⚠️ LOGGING: Sẽ xuất hiện N lần tương ứng với N dòng trong bảng. 
    // Đây là hành vi bình thường, không phải lỗi Loop.
    console.log("re-render: StatusSwitchCell", { id });

    const queryClient = useQueryClient();

    // ⚡ COMPUTED: Tính toán trạng thái boolean từ string
    const isServerActive = status === PRODUCT_STATUS.ACTIVE;

    // 🔄 STATE: Local state để hỗ trợ Optimistic UI (Hiển thị trước, API sau)
    const [localChecked, setLocalChecked] = useState(isServerActive);

    // ⚡ MUTATION: Cấu hình gọi API
    const { mutate, isPending } = useMutation({
        mutationFn: (payload: { id: number; status: string }) => prodService.updateStatusProduct(payload),
        onSuccess: () => {
            toast.success("Cập nhật thành công!");
            // 🔄 SYNC: Làm mới dữ liệu nền để đảm bảo tính nhất quán
            queryClient.invalidateQueries({ queryKey: ["products"] });
        },
        onError: () => {
            toast.error("Có lỗi xảy ra");
            // 🛡️ REVERT: Khôi phục trạng thái cũ nếu API thất bại
            setLocalChecked(isServerActive);
        },
    });

    // ⚡ DEBUG: Theo dõi lý do re-render (Chỉ dùng trong Dev)
    useWhyDidYouRender("StatusSwitchCell", {
        props_status: status,
        state_localChecked: localChecked,
        mutation_isPending: isPending,
        var_isServerActive: isServerActive
    });

    // 🔄 EFFECT: Đồng bộ State nội bộ với Props bên ngoài
    // Tại sao cần? Vì `useState(initial)` chỉ chạy 1 lần lúc Mount.
    // Nếu `ListProduct` fetch lại data mới, Props `status` thay đổi, nhưng `localChecked` sẽ không tự đổi.
    // Effect này giúp "ép" local state update theo server state mới nhất.
    useEffect(() => {
        setLocalChecked(isServerActive);
    }, [isServerActive]);

    // 🎮 HANDLER: Xử lý sự kiện Toggle
    const handleToggle = (checked: boolean) => {
        // 1. Cập nhật UI ngay lập tức (Optimistic)
        setLocalChecked(checked);

        const statusString = checked ? PRODUCT_STATUS.ACTIVE : PRODUCT_STATUS.INACTIVE;

        // 2. Gọi API update
        mutate({ id, status: statusString });
    };

    return (
        <div className="flex justify-center">
            <Switch
                checked={localChecked}
                onChange={handleToggle}
                isLoading={isPending} // 🔄 Feedback: Hiện loading spinner trên switch nếu đang gọi API
                color="blue"
            />
        </div>
    );
}

// ⚡ PERFORMANCE OPTIMIZATION
// Sử dụng memo để:
// 1. Ngăn component này render lại khi `DataTable` render lại (do sort, filter...).
// 2. Chỉ render lại khi chính dòng dữ liệu (row) này thay đổi.
export const StatusSwitchCell = memo(StatusSwitchCellComponent);