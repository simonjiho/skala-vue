<script setup>
/* ----------------------------------------------------------------------------
 *  GlobalNav.vue — 과제 ③ 요구사항 2 "App.vue 에 Navigation Bar(RouterLink) 추가"
 *  --------------------------------------------------------------------------
 *  apple.com 글로벌 내비를 따라 만들었습니다. 좁은 화면에서는 링크 목록을
 *  감추고 PrimeVue Drawer 안으로 옮깁니다.
 * -------------------------------------------------------------------------- */
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import Drawer from 'primevue/drawer'
import UnitToggler from './UnitToggler.vue'
import ThemeToggler from './ThemeToggler.vue'
import { useFavoriteStore } from '@/stores/favoriteStore'

const route = useRoute()
const favoriteStore = useFavoriteStore()

const menuOpen = ref(false)

const links = [
  { to: '/', label: '홈', nav: 'home' },
  { to: '/city/seoul', label: '도시', nav: 'city' },
  { to: '/compare', label: '비교', nav: 'compare' },
  { to: '/about', label: '소개', nav: 'about' },
  { to: '/support', label: '고객 지원', nav: 'support' },
  { to: '/qna', label: 'Q&A 노트', nav: 'qna' },
]

// 페이지가 바뀌면 열려 있던 모바일 메뉴는 닫는다
watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  },
)
</script>

<template>
  <header class="gnav">
    <nav class="gnav__inner" aria-label="전체 메뉴">
      <RouterLink to="/" class="gnav__logo" aria-label="Skala Weather 홈">
        <svg viewBox="0 0 28 20" class="gnav__mark" aria-hidden="true">
          <circle cx="9" cy="7.5" r="4.6" fill="currentColor" opacity="0.55" />
          <path
            d="M8 17.5h11.5a4.6 4.6 0 0 0 .4-9.18A6.2 6.2 0 0 0 8 9.6a4 4 0 0 0 0 7.9Z"
            fill="currentColor"
          />
        </svg>
        <span class="gnav__wordmark">Skala Weather</span>
      </RouterLink>

      <ul class="gnav__links">
        <li v-for="link in links" :key="link.to">
          <RouterLink
            :to="link.to"
            class="gnav__link"
            :class="{ 'gnav__link--on': route.meta.nav === link.nav }"
          >
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>

      <div class="gnav__actions">
        <UnitToggler compact />
        <ThemeToggler />
        <RouterLink
          to="/compare"
          class="gnav__fav"
          :aria-label="`관심 도시 ${favoriteStore.count}곳`"
          title="관심 도시"
        >
          <i class="pi pi-heart-fill"></i>
          <span v-if="favoriteStore.count > 0" class="gnav__fav-count">
            {{ favoriteStore.count }}
          </span>
        </RouterLink>
        <button type="button" class="gnav__burger" aria-label="메뉴 열기" @click="menuOpen = true">
          <i class="pi pi-bars"></i>
        </button>
      </div>
    </nav>

    <Drawer v-model:visible="menuOpen" position="right" header="메뉴" class="gnav-drawer">
      <ul class="gnav__drawer-links">
        <li v-for="link in links" :key="link.to">
          <RouterLink :to="link.to" class="gnav__drawer-link">{{ link.label }}</RouterLink>
        </li>
      </ul>
      <div class="gnav__drawer-foot">
        <UnitToggler />
      </div>
    </Drawer>
  </header>
</template>

<style scoped>
.gnav {
  position: sticky;
  top: 0;
  z-index: 90;
  background: var(--nav-bg);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  border-bottom: 1px solid var(--hairline);
}

.gnav__inner {
  max-width: var(--w-wide);
  margin: 0 auto;
  height: var(--nav-h);
  padding: 0 22px;
  display: flex;
  align-items: center;
  gap: 24px;
}

.gnav__logo {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--text);
  text-decoration: none;
  flex-shrink: 0;
}

.gnav__logo:hover {
  text-decoration: none;
}

.gnav__mark {
  width: 22px;
  height: 16px;
}

.gnav__wordmark {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.015em;
}

.gnav__links {
  display: flex;
  align-items: center;
  gap: 26px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
}

.gnav__link {
  font-size: 13px;
  color: var(--text-2);
  text-decoration: none;
  transition: color 0.2s ease;
  white-space: nowrap;
}

.gnav__link:hover {
  color: var(--text);
  text-decoration: none;
}

.gnav__link--on {
  color: var(--text);
  font-weight: 600;
}

.gnav__actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.gnav__fav {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  color: var(--text-2);
  text-decoration: none;
}

.gnav__fav:hover {
  background: color-mix(in srgb, var(--text) 10%, transparent);
  color: var(--text);
  text-decoration: none;
}

.gnav__fav i {
  font-size: 13px;
}

.gnav__fav-count {
  position: absolute;
  top: 0;
  right: 0;
  min-width: 15px;
  height: 15px;
  padding: 0 4px;
  border-radius: var(--r-pill);
  background: var(--accent);
  color: #fff;
  font-size: 10px;
  line-height: 15px;
  text-align: center;
  font-weight: 600;
}

.gnav__burger {
  display: none;
  width: 30px;
  height: 30px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--text-2);
  cursor: pointer;
}

.gnav__drawer-links {
  list-style: none;
  margin: 0;
  padding: 0;
}

.gnav__drawer-link {
  display: block;
  padding: 14px 2px;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: var(--text);
  text-decoration: none;
  border-bottom: 1px solid var(--hairline);
}

.gnav__drawer-foot {
  margin-top: 24px;
}

@media (max-width: 900px) {
  .gnav__links {
    display: none;
  }

  .gnav__burger {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .gnav__inner {
    justify-content: space-between;
  }
}

@media (max-width: 520px) {
  .gnav__wordmark {
    display: none;
  }
}
</style>
