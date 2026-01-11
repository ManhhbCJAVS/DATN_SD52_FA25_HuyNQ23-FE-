// components/ProductList.tsx
// Component hiển thị danh sách sản phẩm.
import { Product } from "../types/attribute.type";
import ProductCard from "./AttributeCard";

interface Props {
  items: Product[];
}

export default function ProductList({ items }: Props) {
  return (
    <div className="product-list">
      {items.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
