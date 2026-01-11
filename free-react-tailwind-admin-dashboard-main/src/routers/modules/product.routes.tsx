import ProductPage from '@/features/products/pages/ProductPage';
import { RouteObject } from 'react-router-dom';
import { PATH } from '../routePaths';

export const productRoutes: RouteObject[] = [
    {
        path: PATH.PRODUCT.LIST,
        element: <ProductPage />,
    }
] as const;

export const variantRoutes: RouteObject[] = [
    {
        path: PATH.VARIANT.PATTERN,
        element: <div>Trang chi tiết biến thể</div>,
    }
] as const;