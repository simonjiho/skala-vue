<script setup>
/* App.vue — 전체 레이아웃
 * ---------------------------------------------------------------------------
 * 과제 ③ 요구사항 2번: Navigation Bar(RouterLink) + 메인 콘텐츠 영역(RouterView)
 * Ch.6 §2 에서 본 구조를 그대로 썼습니다. 화면이 바뀔 때 갈아 끼워지는 것은
 * 가운데 RouterView 뿐입니다.
 */
import { watchEffect } from 'vue'
import Toast from 'primevue/toast'
import ConfirmDialog from 'primevue/confirmdialog'
import GlobalNav from '@/components/site/GlobalNav.vue'
import SiteFooter from '@/components/site/SiteFooter.vue'
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()

// configStore.theme 이 바뀔 때마다 <html> 의 클래스를 갈아 끼운다.
// 이 클래스 하나로 apple.css 의 다크 토큰과 PrimeVue 의 다크 테마가 동시에 켜진다.
// (main.js 의 darkModeSelector: '.app-dark' 와 짝)
watchEffect(() => {
  document.documentElement.classList.toggle('app-dark', configStore.isDark)
})
</script>

<template>
  <GlobalNav />

  <main class="app-main">
    <RouterView />
  </main>

  <SiteFooter />

  <!-- PrimeVue 전역 서비스가 띄우는 알림 · 확인창이 붙는 자리 -->
  <Toast position="bottom-center" />
  <ConfirmDialog />
</template>

<style scoped>
.app-main {
  min-height: 60vh;
}
</style>
