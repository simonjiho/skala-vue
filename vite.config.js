import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages 는 저장소 이름이 주소에 끼어든다(…/skala-vue/). 그 경로를 여기서 붙인다.
  // 개발 서버는 루트로 띄우므로 빌드할 때만 바꾼다.
  // router 의 createWebHistory(import.meta.env.BASE_URL) 가 이 값을 그대로 받아 간다.
  base: process.env.NODE_ENV === 'production' ? '/skala-vue/' : '/',

  plugins: [vue(), vueDevTools()],

  resolve: {
    alias: {
      // '@' 하나로 src 를 가리킨다 → 상대경로(../../) 지옥 방지
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },

  // [커스텀] 로컬 개발 서버 제어
  server: {
    port: 3000,
    open: true,
  },

  // [커스텀] 빌드 산출물 제어
  build: {
    outDir: 'dist',
  },
})
