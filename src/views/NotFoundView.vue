<script setup>
/*  NotFoundView.vue — 과제 ④ 요구사항 1번의 Catch-all Route 목적지
 *
 *  router/index.js 의 '/:pathMatch(.*)*' 에 걸린 주소가 전부 여기로 옵니다.
 *  요청한 주소를 그대로 찍어 주고, 갈 만한 곳을 링크로 깔아 뒀습니다.
 */
import { useRoute } from 'vue-router'
import { cities } from '@/data/cityData'

const route = useRoute()

const links = [
  { to: '/', label: '홈' },
  { to: '/compare', label: '도시 비교' },
  { to: '/about', label: '서비스 소개' },
  { to: '/support', label: '고객 지원' },
  { to: '/qna', label: 'Q&A 노트' },
]
</script>

<template>
  <section class="section nf">
    <div class="wrap--narrow t-center">
      <p class="t-eyebrow">404</p>
      <h1 class="t-hero">이 주소에는<br />아무것도 없습니다.</h1>
      <p class="t-lead nf__lead">
        주소가 바뀌었거나, 처음부터 없던 페이지일 수 있습니다.<br />
        아래에서 가려던 곳을 골라 주세요.
      </p>

      <p class="nf__path">
        요청한 주소 — <code>{{ route.fullPath }}</code>
      </p>

      <div class="cta-row cta-row--center nf__links">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to" class="link-chevron">
          {{ link.label }}
        </RouterLink>
      </div>

      <div class="nf__cities">
        <p class="t-small nf__cities-title">도시로 바로 가기</p>
        <div class="cta-row cta-row--center">
          <RouterLink
            v-for="city in cities"
            :key="city.id"
            :to="`/city/${city.id}`"
            class="nf__chip"
            :style="{ '--chip': city.accent }"
          >
            {{ city.name }}
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.nf {
  padding-top: 100px;
  padding-bottom: 120px;
}

.nf__lead {
  margin: 22px auto 0;
}

.nf__path {
  margin-top: 20px;
  font-size: 13px;
  color: var(--text-3);
}

.nf__path code {
  font-family: 'SF Mono', ui-monospace, Menlo, Consolas, monospace;
  padding: 3px 8px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--text) 8%, transparent);
}

.nf__links {
  margin-top: 28px;
}

.nf__cities {
  margin-top: 54px;
  padding-top: 34px;
  border-top: 1px solid var(--hairline);
}

.nf__cities-title {
  margin-bottom: 16px;
}

.nf__chip {
  padding: 8px 16px;
  border: 1px solid var(--hairline);
  border-radius: var(--r-pill);
  color: var(--text);
  font-size: 14px;
  text-decoration: none;
}

.nf__chip:hover {
  border-color: var(--chip);
  text-decoration: none;
}
</style>
