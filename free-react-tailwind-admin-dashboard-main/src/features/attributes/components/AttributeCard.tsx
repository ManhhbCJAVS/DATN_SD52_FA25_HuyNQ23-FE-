// Component hiển thị 1 sản phẩm.

// components/ProductCard.tsx
import { Product } from "../types/attribute.type";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <div className="product-card">
      <img src={product.imageUrl} width={120} height={120} />
      <h3>{product.name}</h3>
      <p>Giá: {product.price.toLocaleString()}₫</p>
      <p>Còn lại: {product.stock}</p>
    </div>
  );
}
