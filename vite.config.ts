/**
 * 文件名：vite.config.ts
 * 所属模块：工程配置
 * 作用：Vite 构建配置，注册 Vue 插件、配置 @ 路径别名与本地开发端口。
 */
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 5173,
    open: false,
    proxy: {
      // 本地后端联系表单 API，避免跨域
      '/api': {
        target: 'http://127.0.0.1:8787',
        changeOrigin: true
      }
    }
  }
})
