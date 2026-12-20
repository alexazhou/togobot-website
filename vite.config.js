import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// 静态站：`npm run build` 产出 `dist/`（纯静态，可直接丢到 Cloudflare Pages / Vercel / 任意静态托管）。
export default defineConfig({
  plugins: [vue()],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    target: 'es2020',
  },
});
