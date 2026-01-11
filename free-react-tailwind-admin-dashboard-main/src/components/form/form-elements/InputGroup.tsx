import { EnvelopeIcon } from "../../../icons";
import ComponentCard from "../../common/ComponentCard";
import Label from "../Label";
import PhoneInput from "../group-input/PhoneInput";
import Input from "../input/InputField";

export default function InputGroup() {
  const countries = [
    { code: "US", label: "+1" },
    { code: "GB", label: "+44" },
    { code: "CA", label: "+1" },
    { code: "AU", label: "+61" },
  ];
  const handlePhoneNumberChange = (phoneNumber: string) => {
    console.log("Updated phone number:", phoneNumber);
  };
  return (
    <ComponentCard title="Input Group">
      <div className="space-y-6">
        {/* --- TRƯỜNG HỢP 1: INPUT CÓ ICON BÊN TRÁI (EMAIL) --- */}
        <div>
          <Label>Email</Label>
          <div className="relative">
            <Input
              placeholder="info@gmail.com"
              type="text"
              // QUAN TRỌNG: pl-[62px] (padding-left)
              // Tạo khoảng trống bên trái input để icon có chỗ đứng.
              // Nếu không có class này, chữ người dùng gõ sẽ đè lên icon.
              className="pl-[62px]"
            />
            {/* absolute: Để nằm đè lên input */}
            {/* border-r: Tạo đường kẻ ngăn cách giữa icon và vùng nhập liệu */}
            <span className="absolute left-0 top-1/2 -translate-y-1/2 border-r border-gray-200 px-3.5 py-3 text-gray-500 dark:border-gray-800 dark:text-gray-400">
              <EnvelopeIcon className="size-6" />
            </span>
          </div>
        </div>

        {/* --- TRƯỜNG HỢP 2: PHONE INPUT (DROPDOWN BÊN TRÁI) --- */}
        <div>
          <Label>Phone</Label>
          {/* PhoneInput là component phức tạp, tự xử lý việc render input và dropdown */}
          <PhoneInput
            selectPosition="start" // Dropdown nằm ở đầu (bên trái)
            countries={countries} // Truyền danh sách mã vùng vào
            placeholder="+1 (555) 000-0000"
            onChange={handlePhoneNumberChange}
          />
        </div>{" "}
        <div>
          <Label>Phone</Label>
          <PhoneInput
            selectPosition="end"
            countries={countries}
            placeholder="+1 (555) 000-0000"
            onChange={handlePhoneNumberChange}
          />
        </div>
      </div>
    </ComponentCard>
  );
}
