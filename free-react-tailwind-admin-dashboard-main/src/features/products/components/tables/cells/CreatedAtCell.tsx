// src/components/tables/cells/CreatedAtCell.tsx
import { DataCell } from "@/components/tables/cells/DataCell";

const parseDateSafe = (dateStr: string) => {
    if (!dateStr) return { date: "-", time: "" };

    let date = new Date(dateStr);

    if (isNaN(date.getTime())) {
        try {
            const [datePart, timePart] = dateStr.split(" ");
            if (datePart) {
                const [day, month, year] = datePart.split("-");
                const [hour, minute, second] = (timePart || "00:00:00").split(":");
                date = new Date(
                    parseInt(year),
                    parseInt(month) - 1,
                    parseInt(day),
                    parseInt(hour || "0"),
                    parseInt(minute || "0"),
                    parseInt(second || "0")
                );
            }
        } catch (e) {
            return { date: "Lỗi", time: "" };
        }
    }

    if (isNaN(date.getTime())) return { date: "-", time: "" };

    return {
        date: new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(date),
        time: new Intl.DateTimeFormat('vi-VN', { hour: '2-digit', minute: '2-digit' }).format(date)
    };
};

interface CreatedAtCellProps {
    dateStr: string | number | null | undefined;
}

export function CreatedAtCell({ dateStr }: CreatedAtCellProps) {
    const { date, time } = parseDateSafe(dateStr?.toString() || "");

    return (
        <div className="flex flex-col min-w-0">
            {/* 1. NGÀY THÁNG (Level Regular) */}
            {/* [ĐÃ SỬA]: Bỏ enableCopy, chỉ hiển thị text thuần */}
            <DataCell
                value={date}
                level="regular"
                wrapperClassName="w-fit"
            />

            {/* 2. GIỜ (Level Sub) */}
            <DataCell
                value={time}
                level="sub"
                wrapperClassName="w-fit"
            />
        </div>
    );
}