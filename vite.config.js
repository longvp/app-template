import { defineConfig } from 'vite';
import { resolve, dirname } from 'path';
import { readdirSync } from 'fs';
import { fileURLToPath } from 'url';
import tailwindcss from '@tailwindcss/vite';

// Tự động tìm tất cả file HTML trong thư mục pages
const __dirname = dirname(fileURLToPath(import.meta.url));
const pagesDir = resolve(__dirname, 'pages');
const pageFiles = readdirSync(pagesDir).filter(file => file.endsWith('.html'));

// Tạo object input cho rollupOptions
const input = {};
pageFiles.forEach(file => {
  const name = file.replace('.html', '');
  input[name] = resolve(pagesDir, file);
});

export default defineConfig({
  plugins: [tailwindcss()],

  root: '.', // Root của project

  build: {
    outDir: 'dist',
    emptyOutDir: true,

    rollupOptions: {
      input: input,

      output: {
        // Đặt file output theo cấu trúc phù hợp cho WordPress
        entryFileNames: 'assets/js/[name]-[hash].js',
        chunkFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.');
          const ext = info[info.length - 1];

          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(ext)) {
            return `assets/images/[name]-[hash][extname]`;
          } else if (/woff|woff2|eot|ttf|otf/i.test(ext)) {
            return `assets/fonts/[name]-[hash][extname]`;
          } else if (ext === 'css') {
            return `assets/css/[name]-[hash][extname]`;
          }

          return `assets/[name]-[hash][extname]`;
        },
      },
    },
  },

  server: {
    open: '/pages/facebook.html', // Mở page đầu tiên khi chạy dev
    port: 3000,
  },
});
