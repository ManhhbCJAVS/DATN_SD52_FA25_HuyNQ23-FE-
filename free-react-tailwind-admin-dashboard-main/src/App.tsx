import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "react-router-dom";
import { GlobalToaster } from "./components/ui/toast/Toast";
import { router } from "./routers";


// 2. Tạo instance của QueryClient (Nên để ở ngoài component App để không bị tạo lại mỗi khi re-render)
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1, // Số lần thử lại nếu fetch lỗi
      refetchOnWindowFocus: false, // Tắt vụ tự fetch lại khi click qua lại các tab trình duyệt
      staleTime: 1000 * 60 * 5, // 5 phút (Data coi là tươi trong 5p)
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      {/* Toaster để ngoài Router vẫn hoạt động tốt */}
      <GlobalToaster />

      <RouterProvider router={router} />

    </QueryClientProvider>
  );
}


//  return (
//     // 3. Bọc toàn bộ nội dung trong QueryClientProvider
//     <QueryClientProvider client={queryClient}>
//       <>
//         <GlobalToaster />
//         <ScrollToTop /> {/* Scroll to top on route change*/}

//         <Routes>
//           {/* Admin / Dashboard routes (protected) */}
//           <Route element={<AppLayout />}>
//             <Route index path="/" element={<Home />} />

//             {/* Others Page */}
//             <Route path="/profile" element={<UserProfiles />} />
//             <Route path="/calendar" element={<Calendar />} />
//             <Route path="/blank" element={<Blank />} />

//             {/* Forms */}
//             <Route path="/form-elements" element={<FormElements />} />

//             {/* Tables */}
//             <Route path="/basic-tables" element={<BasicTables />} />

//             {/* Ui Elements */}
//             <Route path="/alerts" element={<Alerts />} />
//             <Route path="/avatars" element={<Avatars />} />
//             <Route path="/badge" element={<Badges />} />
//             <Route path="/buttons" element={<Buttons />} />
//             <Route path="/images" element={<Images />} />
//             <Route path="/videos" element={<Videos />} />

//             {/* Charts */}
//             <Route path="/line-chart" element={<LineChart />} />
//             <Route path="/bar-chart" element={<BarChart />} />
//           </Route>

//           {/* Auth Layout */}
//           <Route path="/signin" element={<SignIn />} />
//           <Route path="/signup" element={<SignUp />} />

//           {/* Fallback Route */}
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </>
//     </QueryClientProvider>
//   );