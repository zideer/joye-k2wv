import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-k2wv/
export default defineConfig({
  base: '/joye-k2wv/',
  server: {
    port: 5177,
    open: false
  },
  preview: {
    port: 4177
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
