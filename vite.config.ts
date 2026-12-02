import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    minify: false, 
    rolldownOptions: { // 若使用 Vite 7 或更早版本，此項名稱為 rollupOptions
      external: ['p5'], // 不把 p5 函式庫打包進去，保留 import p5 from 'p5'
      output: {
        entryFileNames: 'sketch.js', // 直接輸出為 sketch.js
        assetFileNames: "assets/[name][extname]",
      },
    },
  },
});