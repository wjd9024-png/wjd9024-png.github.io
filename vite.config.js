import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// <user>.github.io 저장소는 루트(/)에 배포되므로 base는 '/'
export default defineConfig({
  plugins: [vue()],
  base: '/',
})
