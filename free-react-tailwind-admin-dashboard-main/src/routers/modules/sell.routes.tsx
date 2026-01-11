import { RouteObject } from 'react-router-dom';
import { PATH } from '../routePaths';

export const sellRoutes: RouteObject[] = [
    {
        path: PATH.POS,
        element: <div>Trang bán hàng</div>,
    }
    // Register, ForgotPass...
] as const;