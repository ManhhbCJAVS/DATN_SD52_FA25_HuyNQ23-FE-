import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import * as React from "react";

/**
 * ============================================================================
 * 📦 COMPOUND COMPONENT: Collapse (Accordion Logic)
 * ============================================================================
 * * 🎯 MỤC ĐÍCH (GOAL):
 * - Quản lý việc ẩn/hiện nội dung (Expand/Collapse) một cách mượt mà.
 * - Thay thế việc phải viết thủ công `useState` + `className` ở khắp nơi.
 * - Cung cấp API linh hoạt (Compound Pattern) để tùy biến Trigger và Content.
 
* * * ⚙️ CƠ CHẾ HOẠT ĐỘNG (MECHANISM - HOW IT LIVES):
 * - 1. MOUNTING 📥: 
 * Khởi tạo trạng thái đóng/mở dựa trên prop `defaultOpen` (nếu không quản lý) 
 * hoặc `open` (nếu quản lý từ bên ngoài - Controlled).

* - 2. UPDATING 🔄: 
 * Sử dụng React Context để truyền trạng thái `isOpen` và hàm `toggle` 
 * xuống các component con (Trigger, Content) mà không cần prop drilling.
 * Hỗ trợ cả chế độ "Controlled" (Props drive state) và "Uncontrolled" (Internal state).

* 2. 🔄 UPDATING (Khi nào Re-render?):
 * - CASE A (Uncontrolled): User bấm Trigger -> `setIsOpenState` chạy -> Root Re-render -> Context thay đổi -> Content Re-render.
 * - CASE B (Controlled): Parent đổi prop `open` -> Root Re-render -> Context thay đổi -> Content Re-render.

* - 3. ANIMATION ⚡:
 * Sử dụng kỹ thuật CSS `grid-template-rows` để animate thuộc tính `height: auto`.
 * Đây là cách tối ưu nhất hiện nay, không cần dùng JS để tính toán chiều cao DOM (gây Reflow).
 
* * * ⚠️ TÁC ĐỘNG HIỆU NĂNG (PERFORMANCE):
* - Sử dụng React Context: Khi trạng thái `isOpen` thay đổi, TẤT CẢ component con
 * sử dụng `useCollapse` (Trigger, Content) sẽ Re-render.
 * 
 * - Rất nhẹ. Chỉ gây re-render cho cây con bên trong Collapse khi bấm nút.
 * - 🛡️ Guard Clause: Component con bắt buộc phải nằm trong `Collapse` Provider, 
 * nếu không sẽ bắn lỗi ngay lập tức để Developer phát hiện sớm.

* * * 📝 HƯỚNG DẪN SỬ DỤNG (USAGE):
 * <Collapse defaultOpen>
    * <div className="flex justify-between">
    *   <span>Tiêu đề</span>
    *   <CollapseTrigger>Mở ra</CollapseTrigger>
    * </div>
    * <CollapseContent>
    *   Nội dung bên trong...
    * </CollapseContent>
 * </Collapse>
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 1. CONTEXT SETUP (Hệ thần kinh)
// ----------------------------------------------------------------------------

// 👇 Định nghĩa kiểu dữ liệu cho cái "Kho chứa chung" (Context.Provider value = {} )
interface CollapseContextValue {
    isOpen: boolean;
    toggle: () => void;
}
// 👇 Tạo ra "Trạm phát sóng" Context.
// Mặc định là undefined vì chưa có ai cung cấp dữ liệu cả.
const CollapseContext = React.createContext<CollapseContextValue | undefined>(undefined);

// 👇 Custom Hook này giúp các component con (Trigger/Content) "bắt sóng".
const useCollapse = () => {
    // 1. Thử lấy dữ liệu từ trạm phát sóng gần nhất
    const context = React.useContext(CollapseContext);
    // 2. 🛡️ [GUARD CLAUSE] Nếu không tìm thấy trạm nào (do quên bọc <Collapse> ở ngoài)
    // -> Báo lỗi ngay lập tức để Developer biết mà sửa.
    if (!context) {
        throw new Error("Collapse components must be used within a <Collapse /> parent.");
    }
    // 3. Nếu có, trả về dữ liệu { isOpen, toggle }
    return context;
};

// ----------------------------------------------------------------------------
// 2. ROOT COMPONENT (CÁI VỎ)
// ----------------------------------------------------------------------------

interface CollapseProps {
    defaultOpen?: boolean; // 📥 Trạng thái ban đầu (Uncontrolled mode)
    open?: boolean;        // 📥 Trạng thái kiểm soát từ cha (Controlled mode)
    onOpenChange?: (isOpen: boolean) => void; // 📤 Callback khi trạng thái đổi
    children: React.ReactNode;
    className?: string;
}

export const Collapse = ({
    children,           // Các component con bên trong
    defaultOpen = false,// Giá trị mặc định nếu không ai kiểm soát (Uncontrolled)
    open,               // Giá trị ép buộc từ cha (Controlled)
    onOpenChange,       // Hàm báo tin cho cha khi có thay đổi
    className
}: CollapseProps) => {
    // 🛑 DÒNG 1: Khởi tạo State nội bộ.
    // Dòng này chỉ chạy 1 lần duy nhất khi component được Mount (gắn vào DOM).
    // Nó lấy giá trị `defaultOpen` làm khởi điểm.
    const [isOpenState, setIsOpenState] = React.useState(defaultOpen);

    // 🛑 DÒNG 2: Kiểm tra chế độ hoạt động (Derived State).
    // React kiểm tra xem prop `open` có tồn tại không?
    // - Nếu có (khác undefined) -> Chế độ Controlled (Cha bảo sao nghe vậy).
    // - Nếu không -> Chế độ Uncontrolled (Tự quản lý mình).
    const isControlled = open !== undefined;

    // 🛑 DÒNG 3: Quyết định trạng thái thực sự (Single Source of Truth).
    // Nếu bị kiểm soát -> Dùng `open`. Nếu không -> Dùng `isOpenState` của mình.
    const currentOpen = isControlled ? open : isOpenState;

    // 🛑 DÒNG 4: Tạo hàm xử lý sự kiện (Handler).
    // useCallback giúp hàm này không bị tạo lại mỗi lần render trừ khi dependencies đổi.
    const toggle = React.useCallback(() => {
        // Tính toán trạng thái tiếp theo (đảo ngược hiện tại)
        const nextState = !currentOpen;

        // Nếu mình tự quản lý (Uncontrolled) -> Thì mình tự set state của mình.
        if (!isControlled) {
            setIsOpenState(nextState);
        }

        // Dù thế nào thì cũng báo tin cho cha biết "E hèm, trạng thái vừa đổi đó nha".
        // (Cha có thể dùng thông tin này để cập nhật prop `open` nếu muốn).
        onOpenChange?.(nextState);
    }, [currentOpen, isControlled, onOpenChange]);

    // 🛑 DÒNG 5: Đóng gói dữ liệu để phát sóng.
    // useMemo giúp object này không bị tạo mới liên tục gây re-render thừa.
    const contextValue = React.useMemo(() => ({
        isOpen: currentOpen,
        toggle
    }), [currentOpen, toggle]);

    // 🛑 DÒNG 6: Render giao diện.
    // <Provider> bắt đầu phát sóng `contextValue` xuống cho `children`.
    return (
        <CollapseContext.Provider value={contextValue}>
            <div
                className={cn("w-full", className)}
                // data-state giúp bạn có thể style bằng CSS: [data-state="open"] { ... }
                data-state={currentOpen ? "open" : "closed"}
            >
                {children}
            </div>
        </CollapseContext.Provider>
    );
};

// ----------------------------------------------------------------------------
// 3. TRIGGER COMPONENT (NÚT KÍCH HOẠT)
// ----------------------------------------------------------------------------

interface CollapseTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    asChild?: boolean; // 🎭 Cho phép biến hình thành component con (Slot)
}

export const CollapseTrigger = React.forwardRef<HTMLButtonElement, CollapseTriggerProps>(
    ({ children, className, asChild = false, onClick, ...props }, ref) => {
        // 🛑 DÒNG 1: "Bắt sóng" từ Context.
        // Nó lấy hàm `toggle` để biết phải làm gì khi bị click.
        // Nó lấy `isOpen` để biết hiện tại đang mở hay đóng (cho Accessibility).
        const { toggle, isOpen } = useCollapse();

        // 🛑 DÒNG 2: Quyết định thẻ HTML sẽ render.
        // Nếu asChild=true -> Nó sẽ biến mất và nhường chỗ cho thẻ con (VD: <Button>).
        // Nếu asChild=false -> Nó render thẻ <button> bình thường.
        const Comp = asChild ? Slot : "button";

        return (
            <Comp
                ref={ref}
                // 🛑 DÒNG 3: Gắn sự kiện Click.
                onClick={(e) => {
                    onClick?.(e); // Chạy hàm onClick cũ của user (nếu có).
                    toggle();     // SAU ĐÓ chạy hàm toggle của hệ thống Collapse.
                }}
                // Hỗ trợ trình đọc màn hình cho người khiếm thị
                aria-expanded={isOpen}
                data-state={isOpen ? "open" : "closed"}
                className={cn("cursor-pointer", className)}
                {...props}
            >
                {children}
            </Comp>
        );
    }
);
// ⚠️ [DEVTOOLS]: Đặt tên hiển thị để dễ debug
CollapseTrigger.displayName = "CollapseTrigger";

// ----------------------------------------------------------------------------
// 4. CONTENT COMPONENT (NỘI DUNG ẨN/HIỆN)
// ----------------------------------------------------------------------------

// 🧹 [CLEANUP]: Fix lỗi Interface rỗng bằng Type Alias
type CollapseContentProps = React.HTMLAttributes<HTMLDivElement>;

export const CollapseContent = React.forwardRef<HTMLDivElement, CollapseContentProps>(
    ({ children, className, ...props }, ref) => {
        // 🛑 DÒNG 1: "Bắt sóng" xem có được mở không?
        // Khi `isOpen` thay đổi từ false -> true (hoặc ngược lại), component này sẽ Re-render.
        const { isOpen } = useCollapse();

        return (
            <div
                ref={ref}
                data-state={isOpen ? "open" : "closed"}
                className={cn(
                    // 🛑 DÒNG 2: Cài đặt Animation cơ bản.
                    // transition-all: Mọi thay đổi sẽ diễn ra từ từ.
                    // duration-300: Trong 300ms.
                    // overflow-hidden: Để nội dung không bị tràn ra khi đang đóng.
                    "grid transition-all duration-300 ease-in-out overflow-hidden",

                    // 🛑 DÒNG 3: Logic Đóng/Mở dựa trên `isOpen`.
                    // Nếu isOpen=true  -> grid-rows: 1fr (Chiếm 1 phần không gian -> Mở hết cỡ).
                    // Nếu isOpen=false -> grid-rows: 0fr (Chiếm 0 phần không gian -> Xẹp lép).
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",

                    className
                )}
                {...props}
            >
                {/* 🛑 DÒNG 4: Wrapper bảo vệ.
                   min-h-0 là cực kỳ quan trọng trong Grid. 
                   Nó giúp browser tính toán chiều cao nội dung chính xác để animation mượt mà.
                   Nếu thiếu nó, chữ bên trong có thể bị méo hoặc animation bị giật.
                */}
                <div className="min-h-0">
                    {children}
                </div>
            </div>
        );
    }
);
CollapseContent.displayName = "CollapseContent";