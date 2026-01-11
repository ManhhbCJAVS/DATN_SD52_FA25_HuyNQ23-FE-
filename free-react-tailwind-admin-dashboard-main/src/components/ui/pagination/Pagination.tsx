import { cn } from "@/lib/utils";
import {
    ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, CornerDownLeft, MoreHorizontal
} from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { PaginationBtn } from "./PaginationBtn";
import { PaginationInput } from "./PaginationInput";
import { PaginationSelect } from "./PaginationSelect";

/**
 * =================================================================================================
 * 🧩 FILE: PAGINATION COMPONENT (ORGANISM)
 * =================================================================================================
 * * 🎯 MỤC ĐÍCH (GOAL):
 * - Controller chính quản lý toàn bộ giao diện phân trang.
 * - Kết hợp các atom (Btn, Input, Select) để tạo thành UI hoàn chỉnh.
 * * * ⚙️ CƠ CHẾ HOẠT ĐỘNG (MECHANISM):
 * - Mounting: Tính toán `totalPages` dựa trên `totalElements` và `pageSize`.
 * - Updating:
 * + Khi `currentPage` đổi: Tính toán lại dải trang (`paginationRange`) để hiển thị (VD: 1...5 6 7...10).
 * + Khi `pageSize` đổi: Reset về trang 1 (thông thường) hoặc giữ nguyên logic từ Parent.
 * + Khi nhập "Go to page": Validate -> Gọi `onPageChange`.
 * - Syncing: Đây là "Dumb Component" thông minh. Nó nhận dữ liệu từ Parent và chỉ quản lý UI state tạm thời (input).
 * * * ✨ VISUAL EFFECTS & UX (HIỆU ỨNG & HÀNH VI):
 * - Responsive: Tự động ẩn bớt các nút trang trên mobile (nhờ logic `paginationRange`).
 * - Shake Effect: Rung lắc ô input khi người dùng cố nhập số trang hiện tại (Feedback: "Bạn đang ở trang này rồi").
 * - Layout: Flexbox giúp dàn đều các thành phần (Info - Pagination - Goto).
 * * * ⚠️ LƯU Ý QUAN TRỌNG VỀ RENDER (RENDER TRIGGERS):
 * 1. Nguyên nhân khiến Component này Re-render:
 * - 🔄 Props `totalElements`, `currentPage`: Dữ liệu chính thay đổi.
 * - 🔄 State `goToPageInput`: Khi người dùng gõ từng phím vào ô "Đến trang".
 * - 🔄 State `isShaking`: Khi kích hoạt hiệu ứng rung.
 * 2. Nguyên nhân khiến Parent Re-render:
 * - Sự kiện `onPageChange` hoặc `onPageSizeChange` được gọi -> Parent fetch data mới -> Parent render.
 * * * 📝 HƯỚNG DẪN SỬ DỤNG (USAGE):
 * @example
 * <Pagination 
 * totalElements={100} 
 * pageSize={10} 
 * currentPage={1} 
 * onPageChange={setCurrentPage}
 * onPageSizeChange={setPageSize}
 * />
 * =================================================================================================
 */

interface PaginationProps {
    totalElements: number;      // Tổng số bản ghi
    pageSize: number;           // Số bản ghi trên 1 trang
    currentPage: number;        // Trang hiện tại (1-based)
    onPageChange: (page: number) => void;      // Callback chuyển trang
    onPageSizeChange: (size: number) => void;  // Callback đổi size
    className?: string;
    pageSizeOptions?: number[]; // Các option cho dropdown size
    isLoading?: boolean;        // Trạng thái loading để disable toàn bộ
}

export function Pagination({
    // 📥 PROPS DESTRUCTURING:
    totalElements,
    pageSize,
    currentPage,
    onPageChange,
    onPageSizeChange,
    className,
    pageSizeOptions = [10, 20, 50, 100],
    isLoading = false,
}: PaginationProps) {

    // Tính tổng số trang (Làm tròn lên)
    const totalPages = Math.ceil(totalElements / pageSize);

    // 🔄 State: Quản lý giá trị ô input "Đến trang" (Local state)
    const [goToPageInput, setGoToPageInput] = useState("");
    const [inputError, setInputError] = useState(false);
    const [isShaking, setIsShaking] = useState(false); // State kích hoạt animation rung

    // 🔄 Effect: Reset ô input mỗi khi trang thay đổi từ bên ngoài (Syncing)
    useEffect(() => {
        setGoToPageInput("");
        setInputError(false);
    }, [currentPage, pageSize]);

    // ⚡ Memo: Tính toán danh sách Page Size options
    // Logic: Luôn đảm bảo `pageSize` hiện tại có trong list, và loại bỏ các option lớn hơn `totalElements`
    const calculatedPageSizeOptions = useMemo(() => {
        const smallerOptions = pageSizeOptions.filter(size => size < totalElements);
        const coveringOption = pageSizeOptions.find(size => size >= totalElements);

        if (coveringOption) smallerOptions.push(coveringOption);
        if (smallerOptions.length === 0 && pageSizeOptions.length > 0) smallerOptions.push(pageSizeOptions[0]);

        // Đảm bảo size hiện tại luôn có mặt
        if (!smallerOptions.includes(pageSize)) {
            smallerOptions.push(pageSize);
            smallerOptions.sort((a, b) => a - b);
        }
        return Array.from(new Set(smallerOptions));
    }, [totalElements, pageSizeOptions, pageSize]);


    // ⚡ Memo: Thuật toán tạo dải trang (Pagination Range)
    // Ví dụ: [1, ..., 4, 5, 6, ..., 20]
    const paginationRange = useMemo(() => {
        const pages = new Set<number>();
        if (totalPages >= 1) pages.add(1); // Luôn hiện trang đầu
        const siblingCount = 1; // Số trang liền kề trái/phải trang hiện tại

        for (let i = currentPage - siblingCount; i <= currentPage + siblingCount; i++) {
            if (i > 1 && i < totalPages) pages.add(i);
        }

        if (totalPages > 1) pages.add(totalPages); // Luôn hiện trang cuối

        // Thêm dấu "..." vào các khoảng trống
        return Array.from(pages).sort((a, b) => a - b).reduce((acc: any[], p, i, arr) => {
            if (i > 0 && p - arr[i - 1] > 1) acc.push("...");
            acc.push(p);
            return acc;
        }, []);
    }, [totalPages, currentPage]);

    // Handler: Xử lý Submit form "Đến trang"
    const handleGoToPageSubmit = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!goToPageInput) return;
        let pageNum = parseInt(goToPageInput);
        if (isNaN(pageNum)) return;

        // [LOGIC]: Clamp giá trị trong khoảng [1, totalPages]
        if (pageNum < 1) pageNum = 1;
        if (pageNum > totalPages) pageNum = totalPages;

        // Feedback: Nếu nhập đúng trang hiện tại -> Rung lắc báo hiệu
        if (pageNum === currentPage) {
            setIsShaking(true);
            setTimeout(() => setIsShaking(false), 500); // Tắt rung sau 500ms
            return;
        }
        setInputError(false);
        onPageChange(pageNum); // Gọi callback
        setGoToPageInput(pageNum.toString());
    };

    // Handler: Input change (Chỉ cho phép số & Giới hạn theo totalPages)
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // 1. Chỉ giữ lại số (Loại bỏ ký tự lạ)
        const val = e.target.value.replace(/[^0-9]/g, '');

        // 🛡️ [LOGIC MỚI]: Giới hạn giá trị nhập
        if (val !== "") {
            const numVal = parseInt(val, 10);

            // Nếu số nhập vào lớn hơn Tổng số trang -> Chặn không cho cập nhật state
            // (Nghĩa là người dùng gõ phím nhưng ô input sẽ đứng im, không hiện số đó ra)
            if (numVal > totalPages) {
                return;

                // 💡 Mẹo UX: Nếu bạn muốn nó tự nhảy về trang cuối thay vì chặn cứng
                // thì dùng dòng này: val = totalPages.toString();
            }
        }

        setGoToPageInput(val);
        setInputError(false);
    };

    // 🛡️ Guard: Không render nếu không có dữ liệu
    if (totalElements === 0) return null;

    const startItem = (currentPage - 1) * pageSize + 1;
    const endItem = Math.min(currentPage * pageSize, totalElements);

    return (
        <div
            // 🖌️ [TAILWIND DOCS]: Main Container
            className={cn(
                // [Layout]
                "flex flex-col gap-6 p-3 md:flex-row md:items-center md:justify-between",

                // [Shape & Style]
                "rounded-xl border border-gray-100 bg-white/50 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-900/50",

                // [✨ Animation: Enter]
                "animate-in fade-in slide-in-from-bottom-2 duration-500",

                className
            )}
        >

            {/* --- KHU VỰC TRÁI: Info & Page Size --- */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center justify-between md:justify-start w-full md:w-auto">
                <div className="text-sm text-gray-500 dark:text-gray-400 font-medium px-4">
                    <span className="hidden sm:inline">Hiển thị </span>
                    <span className="font-bold text-gray-900 dark:text-white">{startItem}-{endItem}</span>
                    <span className="mx-1">/</span>
                    <span className="font-bold text-gray-900 dark:text-white">{totalElements}</span>
                    <span className="hidden sm:inline"> bản ghi</span>
                </div>
                {/* Divider dọc */}
                <div className="hidden sm:block h-6 w-[1px] bg-gray-200 dark:bg-gray-700 mx-2" />

                <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-500 whitespace-nowrap hidden lg:inline">Hiển thị</span>
                    <PaginationSelect
                        value={pageSize}
                        options={calculatedPageSizeOptions}
                        onChange={onPageSizeChange}
                        disabled={isLoading}
                    />
                </div>
            </div>

            {/* --- KHU VỰC PHẢI: Buttons & Go to --- */}
            <div className="flex flex-wrap items-center justify-center gap-6 w-full md:w-auto">
                <div className="flex items-center gap-2 bg-gray-50/50 dark:bg-gray-800/50 p-1 rounded-lg border border-gray-100 dark:border-gray-800">
                    <PaginationBtn onClick={() => onPageChange(1)} disabled={currentPage === 1 || isLoading} className="hidden sm:inline-flex">
                        <ChevronsLeft className="h-4 w-4" />
                    </PaginationBtn>
                    <PaginationBtn onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1 || isLoading}>
                        <ChevronLeft className="h-4 w-4" />
                    </PaginationBtn>

                    {/* Dải số trang */}
                    <div className="flex items-center mx-2 gap-2">
                        {paginationRange.map((page, idx) => (
                            <React.Fragment key={idx}>
                                {page === "..." ? (
                                    <div className="flex h-8 w-10 items-center justify-center text-gray-400 select-none">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </div>
                                ) : (
                                    <PaginationBtn
                                        isActive={page === currentPage}
                                        onClick={() => onPageChange(Number(page))}
                                        disabled={isLoading}
                                    >
                                        {page}
                                    </PaginationBtn>
                                )}
                            </React.Fragment>
                        ))}
                    </div>

                    <PaginationBtn onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages || isLoading}>
                        <ChevronRight className="h-4 w-4" />
                    </PaginationBtn>
                    <PaginationBtn onClick={() => onPageChange(totalPages)} disabled={currentPage === totalPages || isLoading} className="hidden sm:inline-flex">
                        <ChevronsRight className="h-4 w-4" />
                    </PaginationBtn>
                </div>

                <div className="hidden lg:block h-8 w-[1px] bg-gray-200 dark:bg-gray-700 mx-2" />

                {/* Form đi đến trang */}
                <form onSubmit={handleGoToPageSubmit} className="flex items-center gap-3 group" noValidate>
                    <span className="text-sm text-gray-400 font-medium whitespace-nowrap group-focus-within:text-brand-600 transition-colors hidden sm:inline">Đến trang</span>
                    <div className="relative">
                        <PaginationInput
                            value={goToPageInput}
                            onChange={handleInputChange}
                            disabled={isLoading}
                            className={cn(
                                "w-20 pr-7 transition-all duration-200",
                                // [✨ Shake Animation]: Kích hoạt class 'animate-shake' khi isShaking = true
                                isShaking && "animate-shake border-brand-500 text-brand-600 ring-2 ring-brand-500/20"
                            )}
                            placeholder=""
                            isError={inputError}
                        />
                        <button
                            type="submit"
                            className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-brand-500 transition-colors"
                            disabled={isLoading}
                        >
                            <CornerDownLeft className="h-3.5 w-3.5" />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}