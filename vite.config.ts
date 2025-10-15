import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import viteCompression from "vite-plugin-compression";

// ملاحظات:
// - لا نستخدم splitVendorChunkPlugin لأنه غير متاح في إصدار Vite الحالي لديك.
// - تقسيم الحِزم يتم عبر rollupOptions.manualChunks.
// - base="/" لضمان عمل الروترات على Vercel.
// - Brotli + Gzip اختياريان (الاحتفاظ بهما مفيد).

export default defineConfig({
  plugins: [
    react(),
    // ضغط Brotli
    viteCompression({
      algorithm: "brotliCompress",
      ext: ".br",
      compressionOptions: { level: 11 },
      threshold: 1024,
      deleteOriginFile: false,
    }),
    // ضغط Gzip (احتياطي)
    viteCompression({
      algorithm: "gzip",
      ext: ".gz",
      threshold: 1024,
      deleteOriginFile: false,
    }),
  ],

  base: "/",

  build: {
    target: "es2020",
    outDir: "dist",
    assetsDir: "assets",
    sourcemap: false,
    cssCodeSplit: true,
    manifest: true,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        entryFileNames: "assets/[name]-[hash].js",
        chunkFileNames: "assets/[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash][extname]",
        // تقسيم منطقي للحزم
        manualChunks: {
          react: ["react", "react-dom"],
          motion: ["framer-motion"],
          ui: ["lucide-react"]
        }
      }
    }
  },

  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },

  define: {
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },
});
