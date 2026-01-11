// // File ProductPage.tsx (.tsx — trang lớn chứa tất cả logic hiển thị)
// // Đây là “Feature Page” của module Product.

// // ProductPage.tsx
// import { useProduct } from "./hooks/useAttribute";
// import ProductList from "./components/AttributeList";

// export default function ProductPage() {
//   const { products, loading } = useProduct();

//   if (loading) {
//     return <p>Đang tải...</p>;
//   }

//   return (
//     <div>
//       <h1>Danh sách sản phẩm</h1>
//       <ProductList items={products} />
//     </div>
//   );
// }
