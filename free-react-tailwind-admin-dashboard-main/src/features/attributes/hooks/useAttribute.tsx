// Hook chứa logic xử lý dữ liệu sản phẩm: gọi API, loading, error...

// hooks/useProduct.ts
import { useEffect, useState } from "react";
import { getProducts } from "../services/attribute.service";
import { Product } from "../types/attribute.type";

export function useProduct() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .finally(() => setLoading(false));
  }, []);

  return { products, loading };
}
