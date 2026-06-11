import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 样板间预览用最小 Vite 配置。入口 index.html → src/main.tsx → examples/list-page
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
});
