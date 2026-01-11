/**
 * GridShape Component
 *
 * Component trang trí (Pure UI), không chứa logic nghiệp vụ.
 * Nhiệm vụ:
 * - Hiển thị các họa tiết dạng lưới (Grid patterns) làm nền cho giao diện Auth.
 * - Vị trí: Một hình ở góc trên-phải và một hình xoay ngược ở góc dưới-trái.
 */

export default function GridShape() {
  return (
    <>
      <div className="absolute right-0 top-0 -z-1 w-full max-w-[250px] xl:max-w-[450px]">
        <img src="/images/shape/grid-01.svg" alt="grid" />
      </div>
      <div className="absolute bottom-0 left-0 -z-1 w-full max-w-[250px] rotate-180 xl:max-w-[450px]">
        <img src="/images/shape/grid-01.svg" alt="grid" />
      </div>
    </>
  );
}
