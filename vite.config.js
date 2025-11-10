import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],

  // ======================================
  // KUNCI: Pengaturan Fallback untuk Router
  // ======================================
  // Untuk memastikan semua navigasi mengarah kembali ke index.html
  server: {
    // Digunakan untuk mode 'npm run dev'
    historyApiFallback: true,
  },
  preview: {
    // Digunakan untuk mode 'npm run preview'
    historyApiFallback: true,
  },
});
