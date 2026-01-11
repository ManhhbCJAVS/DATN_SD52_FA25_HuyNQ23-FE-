
import App from "@/App.tsx";
import { ThemeProvider } from "@/contexts/ThemeProvider";
import "flatpickr/dist/flatpickr.css";
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import "swiper/swiper-bundle.css";
import "./index.css";

// import AuthGlobalProvider from "./AuthGlobalProvider"; 
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <HelmetProvider >
    <ThemeProvider>
      {/* <AuthGlobalProvider> */}
      <App />
      {/* </AuthGlobalProvider> */}
      {/* <ToastContainer position="top-right" autoClose={2500} /> */}
    </ThemeProvider>
  </HelmetProvider>
  // </StrictMode>
);
