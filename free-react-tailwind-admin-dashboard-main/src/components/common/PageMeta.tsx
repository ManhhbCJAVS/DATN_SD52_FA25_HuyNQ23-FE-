// src/components/common/PageMeta.tsx
import { memo } from "react";
import { Helmet } from "react-helmet-async";

const PageMeta = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  // [DEBUG]: Kiểm tra xem code có chạy vào đây không
  console.log("re-render: PageMeta: tiêu đề tab trình duyệt ", title);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
    </Helmet>
  );
};

export default memo(PageMeta);