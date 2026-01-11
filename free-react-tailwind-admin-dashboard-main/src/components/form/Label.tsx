import { FC, ReactNode } from "react";
// twMerge: Giúp gộp các class Tailwind, tự động loại bỏ các class bị trùng lặp (VD: nếu có p-2 và p-4, nó sẽ lấy cái sau cùng).
import { twMerge } from "tailwind-merge";
// clsx: Giúp viết logic điều kiện cho class dễ dàng hơn (VD: hiển thị class A nếu biến B là true).
import { clsx } from "clsx";

interface LabelProps {
  htmlFor?: string; // Dùng để liên kết với ID của thẻ Input (quan trọng cho Accessibility/SEO)
  children: ReactNode; // Nội dung hiển thị bên trong Label (Text, Icon...)
  className?: string; // Cho phép truyền thêm class CSS tùy chỉnh từ bên ngoài
}

const Label: FC<LabelProps> = ({ htmlFor, children, className }) => {
  return (
    <label
      htmlFor={htmlFor} // Khi click vào label này, trình duyệt sẽ focus vào input có ID tương ứng
      className={clsx(
        twMerge(
          "mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400",
          // Nếu có class nào trùng với base styles, class trong `className` sẽ được ưu tiên nhờ twMerge.
          className,
        ),
      )}
    >
      {children}
    </label>
  );
};

export default Label;
