import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";
import mkcert from "vite-plugin-mkcert"; // 1. Import Https
import svgr from "vite-plugin-svgr";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    svgr({
      svgrOptions: {
        icon: true,
        // This will transform your SVG to a React component
        exportType: "named",
        namedExport: "ReactComponent",
      },
    }),
    mkcert({
      hosts: ['fashionbee.store', 'backoffice.fashionbee.store', 'localhost'],
    }) // 2. Kích hoạt plugin tạo HTTPS miễn phí
  ],
  // @: đại diện cho /src của project.
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  // 2. Cấu hình Server để chạy tên miền ảo
  server: {
    // Để host: true để server lắng nghe mọi tên miền trỏ về máy này
    host: true,
    port: 443,
  }
});
