<script setup>
/* SiteFooter.vue — apple.com 푸터 구조.
   값이 바뀌지 않는 화면이라 링크를 columns 배열 하나에 모아 두고 v-for 로 돌립니다. */
import { cities } from '@/data/cityData'

const columns = [
  {
    title: '도시',
    links: cities.slice(0, 3).map((city) => ({ label: city.name, to: `/city/${city.id}` })),
  },
  {
    title: '도시 더 보기',
    links: cities.slice(3).map((city) => ({ label: city.name, to: `/city/${city.id}` })),
  },
  {
    title: '둘러보기',
    links: [
      { label: '기후 비교', to: '/compare' },
      { label: '서비스 소개', to: '/about' },
      { label: '고객 지원', to: '/support' },
      { label: 'Q&A 노트', to: '/qna' },
    ],
  },
  {
    title: '데이터 출처',
    links: [
      { label: 'OpenWeatherMap', href: 'https://openweathermap.org/api' },
      {
        label: 'Open-Meteo Archive',
        href: 'https://open-meteo.com/en/docs/historical-weather-api',
      },
      { label: 'PrimeVue', href: 'https://primevue.org' },
    ],
  },
]

const appMode = import.meta.env.VITE_APP_MODE
</script>

<template>
  <footer class="foot">
    <div class="foot__inner">
      <p class="foot__note">
        이 사이트는 SKALA Full-stack Engineering · Frontend Framework(Vue.js) 과정의 최종 과제
        결과물입니다. 기온·강수 수치는 Open-Meteo(ERA5 재분석)의 2022~2024년 기록을, 실시간 날씨는
        OpenWeatherMap 을 사용합니다.
      </p>

      <div class="foot__grid">
        <div v-for="column in columns" :key="column.title" class="foot__col">
          <h3 class="foot__col-title">{{ column.title }}</h3>
          <ul>
            <li v-for="link in column.links" :key="link.label">
              <RouterLink v-if="link.to" :to="link.to" class="foot__link">
                {{ link.label }}
              </RouterLink>
              <a
                v-else
                :href="link.href"
                class="foot__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="foot__bar">
        <p class="foot__fine">Skala Weather · 김지호 · SKALA 6주차 Vue.js 최종 과제</p>
        <p class="foot__fine">빌드 모드: {{ appMode }}</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.foot {
  background: var(--bg-alt);
  border-top: 1px solid var(--hairline);
  padding: 40px 22px 56px;
}

.foot__inner {
  max-width: var(--w-wide);
  margin: 0 auto;
}

.foot__note {
  font-size: 12px;
  line-height: 1.5;
  color: var(--text-3);
  max-width: 760px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--hairline);
}

.foot__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 28px;
  padding: 28px 0;
}

.foot__col-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 10px;
}

.foot__col ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.foot__col li + li {
  margin-top: 8px;
}

.foot__link {
  font-size: 12px;
  color: var(--text-3);
  text-decoration: none;
}

.foot__link:hover {
  color: var(--text);
  text-decoration: underline;
}

.foot__bar {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 24px;
  justify-content: space-between;
  padding-top: 18px;
  border-top: 1px solid var(--hairline);
}

.foot__fine {
  font-size: 12px;
  color: var(--text-3);
}

@media (max-width: 834px) {
  .foot__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
