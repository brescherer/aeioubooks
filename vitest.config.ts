import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  plugins: [react()],
  base: './', // 🔑 Relativo para file://
  build: {
    outDir: 'dist',
    emptyOutDir: true, // limpa dist antigo
    rollupOptions: {
      output: {
        assetFileNames: 'assets/[name]-[hash][extname]', // garante pasta assets
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
});
