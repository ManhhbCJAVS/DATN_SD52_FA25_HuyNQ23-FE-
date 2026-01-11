// index.tsx

import React, { lazy, Suspense } from "react"; // 1. Import lazy và Suspense
import { createBrowserRouter } from "react-router-dom";

// Import typescripts
import { ROLES } from "@/constants/roles";
import { requireRoleLoader } from "./auth.guard";

// Import Modules Routes
import Chips from "@/pages/UiElements/Chips";
import Collapses from "@/pages/UiElements/Collapses";
import { authRoutes } from "./modules/auth.routes";
import { productRoutes, variantRoutes } from "./modules/product.routes";


// Import Pages (Chuyển từ App.tsx sang)
const AppLayout = lazy(() => import("@/layouts/admin/AppLayout"));
const Blank = lazy(() => import("@/pages/Blank"));
const Calendar = lazy(() => import("@/pages/Calendar"));
const BarChart = lazy(() => import("@/pages/Charts/BarChart"));
const LineChart = lazy(() => import("@/pages/Charts/LineChart"));
const Home = lazy(() => import("@/pages/Dashboard/Home"));
const FormElements = lazy(() => import("@/pages/Forms/FormElements"));
const NotFound = lazy(() => import("@/pages/OtherPage/NotFound"));
const BasicTables = lazy(() => import("@/pages/Tables/BasicTables"));
const Alerts = lazy(() => import("@/pages/UiElements/Alerts"));
const Avatars = lazy(() => import("@/pages/UiElements/Avatars"));
const Badges = lazy(() => import("@/pages/UiElements/Badges"));
const Buttons = lazy(() => import("@/pages/UiElements/Buttons"));
const Images = lazy(() => import("@/pages/UiElements/Images"));
const Videos = lazy(() => import("@/pages/UiElements/Videos"));
const UserProfiles = lazy(() => import("@/pages/UserProfiles"));

const Selects = lazy(() => import("@/pages/UiElements/Selects"));

// Vì component Lazy chưa có code ngay lập tức, React cần biết hiển thị gì trong lúc chờ tải.
const lazyLoad = (Component: React.ComponentType) => {
    return (
        <Suspense fallback={<div className="p-4">Loading page...</div>}>
            <Component />
        </Suspense>
    );
};

//createBrowserRouter(RouteObject[])
export const router = createBrowserRouter([
    // --- KHU VỰC 1: AUTHENTICATION (Login/Register) ---
    {
        // Bọc authRoutes lại và gắn Guard "Cấm người đã Login"
        // loader: preventAuthAccessLoader(),
        children: [
            ...authRoutes, // Các route con: /login, /register...
        ]
    },
    {
        element: lazyLoad(AppLayout),
        loader: requireRoleLoader([ROLES.ADMIN]),
        children: [
            ...productRoutes,
            ...variantRoutes
        ]
    },
    {
        element: lazyLoad(AppLayout),
        loader: requireRoleLoader([ROLES.ADMIN]),
        children: [
            // { path: "/", element: <Navigate to={PATH.ADMIN.DASHBOARD} replace /> },
            { path: "/dashboard", element: lazyLoad(Home) },

            // Các trang chức năng khác
            { path: "profile", element: lazyLoad(UserProfiles) },
            { path: "calendar", element: lazyLoad(Calendar) },
            { path: "blank", element: lazyLoad(Blank) },

            // Forms
            { path: "form-elements", element: lazyLoad(FormElements) },

            // Tables
            { path: "basic-tables", element: lazyLoad(BasicTables) },

            // UI Elements
            { path: "alerts", element: lazyLoad(Alerts) },
            { path: "avatars", element: lazyLoad(Avatars) },
            { path: "badge", element: lazyLoad(Badges) },
            { path: "buttons", element: lazyLoad(Buttons) },

            { path: "collapsibles", element: lazyLoad(Collapses) },
            { path: "chips", element: lazyLoad(Chips) },
            { path: "selects", element: lazyLoad(Selects) },

            { path: "images", element: lazyLoad(Images) },
            { path: "videos", element: lazyLoad(Videos) },

            // Charts
            { path: "line-chart", element: lazyLoad(LineChart) },
            { path: "bar-chart", element: lazyLoad(BarChart) },
        ]
    },
    // --- KHU VỰC 3: CATCH ALL (404) ---
    {
        path: "*",
        element: lazyLoad(NotFound)
    },
]);