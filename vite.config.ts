import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// 多页入口：首页 + 三个项目页各一份 HTML（各自的 <head> 供爬虫与链接预览使用）。
// nginx 的 try_files $uri $uri/ /index.html 会让 /mimi/ 等目录直接命中各自 index.html。
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "dist",
    assetsInlineLimit: 2048,
    rollupOptions: {
      input: {
        home: "index.html",
        mimi: "mimi/index.html",
        mina: "mina/index.html",
        midou: "midou-ui/index.html",
      },
    },
  },
});