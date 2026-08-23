/* main.js — 애플리케이션 진입점
 * Ch.7 Pinia, Ch.6 Router, Ch.9 UI Library 를 여기서 app.use() 로 등록합니다.
 */
import '@/assets/apple.css'
import 'primeicons/primeicons.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import PrimeVue from 'primevue/config'
import ToastService from 'primevue/toastservice'
import ConfirmationService from 'primevue/confirmationservice'
import SkalaWeatherPreset from '@/theme/skalaWeatherPreset'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

// 이번 과제에서 고른 UI 라이브러리.
// darkModeSelector 는 configStore.theme 이 켜고 끄는 <html>.app-dark 를 가리킨다.
// cssLayer 로 PrimeVue 스타일을 @layer 안에 넣어야 레이어가 없는 apple.css 가 이긴다.
app.use(PrimeVue, {
  theme: {
    preset: SkalaWeatherPreset,
    options: {
      darkModeSelector: '.app-dark',
      cssLayer: { name: 'primevue', order: 'primevue' },
    },
  },
  ripple: false,
})

// Toast 와 ConfirmDialog 는 서비스도 같이 등록해야 쓸 수 있다
app.use(ToastService)
app.use(ConfirmationService)

app.mount('#app')

console.log(`[Skala Weather] 실행 모드: ${import.meta.env.VITE_APP_MODE}`)
