import SignIn from '@/features/auth/pages/SignIn';
import { RouteObject } from 'react-router-dom';
import { PATH } from '../routePaths';
export const authRoutes: RouteObject[] = [
    {
        path: PATH.AUTH.LOGIN,
        element: <SignIn />,
    }
    // Register, ForgotPass...
] as const;