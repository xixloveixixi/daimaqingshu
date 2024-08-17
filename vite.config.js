import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(), // Enables Vue.js support
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
    // 确保这行设置正确
    assetsInclude: ['**/*.jpg', '**/*.jpeg', '**/*.png'], // 可以考虑添加其他格式
  }
  
});
