import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import checker from "vite-plugin-checker";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    checker({
      typescript: true, // проверка TS-типов
    }),
  ],
  server: {
    port: 5173, // можно изменить порт
    open: true, // открывать браузер автоматически
  },
  resolve: {
    alias: {
      "@": "/src", // чтобы писать import X from "@/components/..."
    },
  },
  build: {
    sourcemap: true, // удобно для отладки
  },
});
