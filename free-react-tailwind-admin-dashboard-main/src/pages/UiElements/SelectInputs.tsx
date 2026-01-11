import AvatarSelect, { Option } from "@/components/test/AvatarSelect";
import { useEffect, useState } from "react";
import ComponentCard from "../../components/common/ComponentCard";
import Label from "../../components/form/Label";

export default function SelectInputs() {
  const [selectedPerson, setSelectedPerson] = useState('');

  // STATE: Danh sách options được quản lý bởi Parent
  const [peopleOptions, setPeopleOptions] = useState<Option[]>([]);

  // STATE: Trạng thái loading (tùy chọn để UI mượt hơn)
  const [isLoading, setIsLoading] = useState(false);

  // GIẢ LẬP HÀM GỌI API (Fetch Data)
  const fetchUsers = async (keyword: string = "") => {
    setIsLoading(true);
    console.log(`📡 Đang gọi API với từ khóa: "${keyword}"...`);

    // Giả lập độ trễ mạng 500ms
    setTimeout(() => {
      // Đây là dữ liệu giả (Mock DB)
      const allUsers = [
        { value: '1', label: 'Wade Coopesr' },
        { value: '2', label: 'Wade Cooper43', avatar: 'https://res.cloudinary.com/dlyy8kxku/image/upload/v1763450112/datn_sd52_fa25_huynq203/product_variants/jikkjln33mpwk8atien6.jpg' },
        { value: '3', label: 'Wade geCooper', avatar: 'https://res.cloudinary.com/dlyy8kxku/image/upload/v1763450112/datn_sd52_fa25_huynq203/product_variants/jikkjln33mpwk8atien6.jpg' },
        { value: '4', label: 'Arlene Mccoy', avatar: 'https://res.cloudinary.com/dlyy8kxku/image/upload/v1763449971/datn_sd52_fa25_huynq203/product_variants/phgq9e8rzcszf9pis8xu.jpg' },
        { value: '11', label: 'Arlene Mcco43y', avatar: 'https://res.cloudinary.com/dlyy8kxku/image/upload/v1763449971/datn_sd52_fa25_huynq203/product_variants/phgq9e8rzcszf9pis8xu.jpg' },
        { value: '5', label: 'Arlene Mcceoy', avatar: 'https://res.cloudinary.com/dlyy8kxku/image/upload/v1763449971/datn_sd52_fa25_huynq203/product_variants/phgq9e8rzcszf9pis8xu.jpg' },
        { value: '6', label: 'Arlene Mcc4oy', avatar: 'https://res.cloudinary.com/dlyy8kxku/image/upload/v1763449971/datn_sd52_fa25_huynq203/product_variants/phgq9e8rzcszf9pis8xu.jpg' },
        { value: '7', label: 'Arlene Mcceoy', avatar: 'https://res.cloudinary.com/dlyy8kxku/image/upload/v1763449971/datn_sd52_fa25_huynq203/product_variants/phgq9e8rzcszf9pis8xu.jpg' },
        { value: '8', label: 'Arlene Mccoy', avatar: 'https://res.cloudinary.com/dlyy8kxku/image/upload/v1763449971/datn_sd52_fa25_huynq203/product_variants/phgq9e8rzcszf9pis8xu.jpg' },
        { value: '9', label: 'Ar6lene Mcc5oy', avatar: 'https://res.cloudinary.com/dlyy8kxku/image/upload/v1763449971/datn_sd52_fa25_huynq203/product_variants/phgq9e8rzcszf9pis8xu.jpg' },
        { value: '10', label: 'Arlene 7Mccoy', avatar: 'https://res.cloudinary.com/dlyy8kxku/image/upload/v1763449971/datn_sd52_fa25_huynq203/product_variants/phgq9e8rzcszf9pis8xu.jpg' },
      ];

      // Giả lập việc Server lọc dữ liệu trả về
      const filteredData = allUsers.filter(user =>
        user.label.toLowerCase().includes(keyword.toLowerCase())
      );

      setPeopleOptions(filteredData); // Cập nhật danh sách cho con hiển thị
      setIsLoading(false);
    }, 500);
  };

  // 1. Gọi API lần đầu khi Mount component (Lấy danh sách mặc định)
  useEffect(() => {
    fetchUsers("");
  }, []);

  // 2. Hàm xử lý khi Search Input thay đổi từ Child
  const handleSearch = (keyword: string) => {
    // Ở đây bạn có thể dùng Debounce (lodash.debounce) để tránh spam API
    fetchUsers(keyword);
  };

  return (
    <ComponentCard title="Select Inputs">
      <div className="mb-6">
        <Label >Chọn nhân viên (Server-side Search)</Label>
        <AvatarSelect
          // Truyền danh sách options từ state của Parent
          options={peopleOptions}

          value={selectedPerson}
          onChange={(val) => setSelectedPerson(val)}

          // Truyền hàm gọi API vào đây
          onSearch={handleSearch}

          placeholder={isLoading ? "Đang tải dữ liệu..." : "Chọn nhân viên..."}
          searchPlaceholder="Nhập tên để tìm kiếm..."
        />

        <p className="mt-2 text-xs text-gray-500">
          Giá trị đang chọn: {selectedPerson || "Chưa chọn"}
        </p>
      </div>
    </ComponentCard>
  );
}