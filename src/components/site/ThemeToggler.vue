<script setup>
// ThemeToggler.vue — configStore 에 추가한 theme state 를 바꾸는 버튼.
// 과제 ④ 요구사항 4번 "configStore 에 state·getter·action 을 추가한다".
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()
</script>

<template>
  <button
    type="button"
    class="theme-toggler"
    :aria-label="configStore.isDark ? '라이트 모드로 전환' : '다크 모드로 전환'"
    :title="configStore.isDark ? '라이트 모드로 전환' : '다크 모드로 전환'"
    @click="configStore.toggleTheme"
  >
    <i :class="configStore.isDark ? 'pi pi-sun' : 'pi pi-moon'"></i>
  </button>
</template>

<style scoped>
.theme-toggler {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--text-2);
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.theme-toggler:hover {
  background: color-mix(in srgb, var(--text) 10%, transparent);
  color: var(--text);
}

.theme-toggler i {
  font-size: 14px;
}
</style>
