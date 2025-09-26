import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@shared": path.resolve(__dirname, "src/shared"),
      "@features": path.resolve(__dirname, "src/features"),
      "@auth": path.resolve(__dirname, "src/features/auth"),
      "@category": path.resolve(__dirname, "src/features/category"),
      "@products": path.resolve(__dirname, "src/features/products"),
      "@tags": path.resolve(__dirname, "src/features/tags"),
      "@variantType": path.resolve(__dirname, "src/features/variantType"),
      "@dashboard": path.resolve(__dirname, "src/features/dashboard"),
      "@routes": path.resolve(__dirname, "src/routes"),
    },
  },
});
