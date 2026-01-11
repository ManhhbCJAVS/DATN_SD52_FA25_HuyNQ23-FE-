import { useState } from "react";
import ComponentCard from "../../components/common/ComponentCard";
import SearchInput from "../../components/test/SearchInput";

export default function SearchInputDemo() {

    // 3. Tạo state để lưu từ khóa tìm kiếm
    const [searchTerm, setSearchTerm] = useState("");

    // Hàm xử lý khi người dùng gõ vào ô tìm kiếm
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
        // Tại đây bạn có thể gọi API tìm kiếm hoặc filter dữ liệu local
        console.log("Đang tìm kiếm:", e.target.value);
    };
    return (
        <ComponentCard title="Tìm kiếm & Bộ lọc">
            <div className="w-full md:w-72">
                <SearchInput
                    value={searchTerm}
                    onChange={handleSearchChange}
                    placeholder="Tìm kiếm sản phẩm theo tên, mã..."
                />
            </div>
        </ComponentCard>
    )
}
