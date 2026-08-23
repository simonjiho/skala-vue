<script setup>
/*  WeatherAboutView.vue — 과제 ④ 요구사항 5번
 *    "적당한 내용 작성 및 메인 대시보드로 돌아가기 작성"
 *
 *  화면 구성은 apple.com 소개 페이지를 참고했습니다. 내용은 데이터를 어디서
 *  받아 왔고 그 값이 어디까지 맞는지에 무게를 뒀습니다.
 */
import { useRouter } from 'vue-router'
import Timeline from 'primevue/timeline'
import RevealSection from '@/components/site/RevealSection.vue'
import LandmarkArt from '@/components/weather/LandmarkArt.vue'
import { cities } from '@/data/cityData'

const router = useRouter()

const journey = [
  {
    day: '1일차 · 8/18',
    title: 'JavaScript 와 Vue 의 출발점',
    desc: '모듈 · 비동기 · SFC · ref(). 화면을 데이터로 그린다는 게 무슨 말인지 여기서 처음 알았습니다.',
  },
  {
    day: '2일차 · 8/19',
    title: '디렉티브와 Composition API',
    desc: 'v-if · v-for · v-on · v-model, 그리고 computed · watch · watchEffect. 이 사이트의 검색과 필터가 전부 여기서 나왔습니다.',
  },
  {
    day: '3일차 · 8/20',
    title: 'Component 와 Router',
    desc: 'Props / Emits / Slot 으로 화면을 쪼개고, 페이지 개념을 배웠습니다. 도시 타일과 상세 페이지의 구조가 이날의 결과물입니다.',
  },
  {
    day: '4일차 · 8/21',
    title: 'Pinia · Axios · UI Library · 배포',
    desc: 'Pinia 로 전역 저장소를 만들고, Axios 로 실제 서버 데이터를 받아 왔습니다. PrimeVue 를 붙이고 정적 빌드까지 했습니다.',
  },
]

const stack = [
  { name: 'Vue 3', role: 'Composition API · <script setup>' },
  { name: 'Vue Router', role: '동적 경로 · Catch-all · 지연 로딩 · Navigation Guard' },
  { name: 'Pinia', role: 'configStore · favoriteStore · weatherStore · climateStore' },
  { name: 'Axios', role: 'baseURL 인스턴스 · 요청/응답 인터셉터' },
  { name: 'PrimeVue 4', role: 'Chart · DatePicker · DataTable · Accordion · Tabs 등' },
  { name: 'Vite', role: '개발 서버 · 환경 변수 · 정적 빌드' },
]

const dataSources = [
  {
    name: 'Open-Meteo Historical Weather API',
    what: '2022-01-01 ~ 2024-12-31, 도시별 일별 최고 · 최저 · 평균 기온과 강수량',
    why: '이 사이트의 그래프와 연교차 · 쾌적일수 · 폭염일수는 전부 여기서 계산합니다. API 키가 필요 없어서 누구든 받아서 바로 돌려볼 수 있습니다.',
  },
  {
    name: 'OpenWeatherMap',
    what: '현재 날씨 · 5일 / 3시간 예보 · 대기 오염도',
    why: '"지금 이 도시" 를 보여주는 부분. 무료 요금제라 조회만 되고, 과거 기록은 안 줍니다. 그래서 위의 API 를 하나 더 붙였습니다.',
  },
]
</script>

<template>
  <!-- 히어로 -->
  <section class="section abt__hero">
    <div class="wrap--narrow t-center">
      <p class="t-eyebrow">서비스 소개</p>
      <h1 class="t-hero">하루는 날씨.<br />한 해는 기후.</h1>
      <p class="t-lead abt__lead">
        여섯 도시의 2022~2024년 일별 관측 기록을 월 단위로 묶어,
        <strong>한 해의 기온이 어디까지 오르내리는지</strong>를 도시마다 똑같은 방식으로
        정리했습니다.
      </p>
    </div>
  </section>

  <!-- 연교차 설명 -->
  <RevealSection>
    <section class="section section--dark">
      <div class="wrap--narrow">
        <h2 class="t-display t-on-dark abt__h2">한 숫자로<br />여섯 도시를 견줍니다.</h2>
        <div class="abt__cols">
          <p class="t-body t-on-dark-2">
            연교차는 가장 더운 달의 평균 기온에서 가장 추운 달의 평균 기온을 뺀 값입니다. 관측
            기간과 계산 방법을 여섯 도시에 똑같이 맞춰 두면, 이 한 숫자만으로 서로 다른 대륙의
            도시를 바로 견줄 수 있습니다.
          </p>
          <p class="t-body t-on-dark-2">
            서울이 28.7도, 시드니가 10.5도입니다. 레이캬비크는 서울보다 위도가 26도나 높은데
            12.9도밖에 안 됩니다. 겨울에도 크게 춥지 않은 건 북대서양 해류 때문입니다.
          </p>
        </div>

        <div class="cta-row abt__dark-cta">
          <RouterLink to="/compare" class="link-chevron">여섯 도시 겹쳐 보기</RouterLink>
        </div>
      </div>
    </section>
  </RevealSection>

  <!-- 데이터 출처 -->
  <RevealSection>
    <section class="section">
      <div class="wrap">
        <h2 class="t-title abt__h2">숫자의 출처.</h2>
        <p class="t-body abt__sub">
          화면에 나오는 값은 전부 아래 두 곳의 공개 API 에서 받아 계산한 것입니다.
        </p>

        <div class="grid-2 abt__sources">
          <article v-for="source in dataSources" :key="source.name" class="card">
            <h3 class="t-head abt__source-name">{{ source.name }}</h3>
            <p class="t-small abt__source-what">{{ source.what }}</p>
            <p class="t-body abt__source-why">{{ source.why }}</p>
          </article>
        </div>

        <div class="abt__caveat">
          <h3 class="t-head abt__caveat-title">이 숫자의 한계.</h3>
          <p class="t-body abt__caveat-body">
            기상학에서 말하는 정식 <strong>평년값은 30년 평균</strong>입니다. 이 사이트는 무료 API
            호출량을 생각해 최근 3년(2022~2024) 평균을 씁니다. 그래서 어디에도 "평년값" 이라고 쓰지
            않고 "3년 평균" 이라고 적었습니다.
          </p>
          <p class="t-body abt__caveat-body">
            Open-Meteo 의 과거 자료는 관측소에서 잰 값이 아닙니다. 전 세계 관측을 기상 모델에 넣고
            다시 계산해 격자 단위로 채운 <strong>ERA5 재분석(reanalysis) 격자값</strong>이라,
            관측소가 없는 곳도 값이 나오는 대신 평년값과는 조금씩 어긋납니다. 여섯 도시를 공식
            평년값과 대조해 보니
            <strong>연평균 기온은 1℃ 안쪽으로 따라갔지만, 강수량은 1.0~2.1배까지 높게</strong>
            나왔습니다. 강수량은 레이캬비크가 가장 크게 벌어집니다.
          </p>
          <p class="t-body abt__caveat-body">
            그래서 연교차나 쾌적일수처럼 <strong>기온에서 나온 지표</strong>를 앞쪽에 놓고, 강수량은
            참고값으로만 씁니다.
          </p>
        </div>
      </div>
    </section>
  </RevealSection>

  <!-- 도시 라인업 -->
  <RevealSection>
    <section class="section section--alt">
      <div class="wrap--wide">
        <h2 class="t-title abt__h2">여섯 도시를 고른 기준.</h2>
        <p class="t-body abt__sub">
          기후가 서로 최대한 겹치지 않도록 골랐습니다. 대륙성 · 해양성 · 사막 · 남반구 · 아북극이 한
          화면에 들어와야 겹쳐 놓았을 때 차이가 보이기 때문입니다.
        </p>

        <div class="abt__cities">
          <RouterLink
            v-for="city in cities"
            :key="city.id"
            :to="`/city/${city.id}`"
            class="abt__city"
          >
            <LandmarkArt
              :art="city.landmarks[0].art"
              :from="city.hero.from"
              :via="city.hero.via"
              :to="city.hero.to"
              ratio="4 / 3"
              fit="contain"
            />
            <span class="abt__city-name">{{ city.name }}</span>
            <span class="abt__city-type">{{ city.climateType }}</span>
            <span class="abt__city-note">{{ city.signatureNote }}</span>
          </RouterLink>
        </div>
      </div>
    </section>
  </RevealSection>

  <!-- 4일 타임라인 -->
  <RevealSection>
    <section class="section">
      <div class="wrap--narrow">
        <h2 class="t-title abt__h2">4일 동안 만들어진 것.</h2>
        <p class="t-body abt__sub">
          이 사이트는 SKALA Full-stack Engineering 과정의 Vue.js 최종 과제입니다. 매일 배운 내용이
          순서대로 들어가 있습니다.
        </p>

        <Timeline :value="journey" class="abt__timeline">
          <template #content="{ item }">
            <p class="abt__tl-day">{{ item.day }}</p>
            <h3 class="abt__tl-title">{{ item.title }}</h3>
            <p class="abt__tl-desc">{{ item.desc }}</p>
          </template>
        </Timeline>

        <h3 class="t-head abt__stack-title">쓰인 기술</h3>
        <dl class="abt__stack">
          <div v-for="item in stack" :key="item.name" class="spec-row">
            <dt>{{ item.name }}</dt>
            <dd>{{ item.role }}</dd>
          </div>
        </dl>

        <div class="cta-row abt__stack-cta">
          <RouterLink to="/support" class="link-chevron">과제별 구현 내용 보기</RouterLink>
          <RouterLink to="/qna" class="link-chevron">Q&amp;A 노트 보기</RouterLink>
        </div>
      </div>
    </section>
  </RevealSection>

  <!-- 돌아가기 (요구사항 5) -->
  <section class="section section--alt t-center">
    <div class="wrap--narrow">
      <h2 class="t-title">소개는 여기까지입니다.</h2>
      <p class="t-body abt__back-lead">도시 페이지에는 월별 그래프와 5일 예보가 함께 있습니다.</p>
      <div class="cta-row cta-row--center abt__back-cta">
        <!-- 버튼이라 RouterLink 를 못 쓴다. router.push 로 복귀 (Programmatic Navigation) -->
        <button type="button" class="btn-pill" @click="router.push('/')">
          메인 대시보드로 돌아가기
        </button>
        <RouterLink to="/compare" class="link-chevron">기후 비교로 가기</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.abt__hero {
  padding-top: 80px;
}

.abt__lead {
  margin: 22px auto 0;
  max-width: 620px;
}

.abt__h2 {
  margin-bottom: 10px;
}

.abt__sub {
  max-width: 640px;
  margin-bottom: 34px;
}

.abt__cols {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 26px;
  margin-top: 26px;
}

.abt__dark-cta {
  margin-top: 34px;
}

/* 데이터 출처 */
.abt__sources {
  margin-top: 8px;
}

.abt__source-name {
  margin-bottom: 6px;
}

.abt__source-what {
  margin-bottom: 12px;
}

.abt__source-why {
  font-size: 15px;
  line-height: 1.65;
}

.abt__caveat {
  margin-top: 34px;
  padding: 26px 28px;
  border-radius: var(--r-card);
  background: var(--bg-alt);
  max-width: 780px;
}

.abt__caveat-title {
  margin-bottom: 12px;
}

.abt__caveat-body + .abt__caveat-body {
  margin-top: 12px;
}

/* 도시 목록 */
.abt__cities {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.abt__city {
  display: block;
  padding-bottom: 20px;
  border: 1px solid var(--hairline);
  border-radius: var(--r-tile);
  background: var(--bg-elev);
  color: var(--text);
  text-decoration: none;
  overflow: hidden;
  transition: transform 0.22s ease;
}

.abt__city:hover {
  transform: translateY(-3px);
  text-decoration: none;
}

.abt__city :deep(.lart) {
  border-radius: 0;
}

.abt__city-name {
  display: block;
  margin: 16px 20px 0;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.015em;
}

.abt__city-type {
  display: block;
  margin: 2px 20px 0;
  font-size: 12px;
  color: var(--text-3);
}

.abt__city-note {
  display: block;
  margin: 10px 20px 0;
  font-size: 14px;
  line-height: 1.55;
  color: var(--text-2);
}

/* 타임라인 */
.abt__timeline :deep(.p-timeline-event-opposite) {
  display: none;
}

.abt__tl-day {
  font-size: 12px;
  font-weight: 600;
  color: var(--accent);
}

.abt__tl-title {
  margin-top: 3px;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.abt__tl-desc {
  margin-top: 5px;
  padding-bottom: 26px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--text-2);
}

/* 기술 스택 */
.abt__stack-title {
  margin-top: 40px;
  margin-bottom: 6px;
}

.abt__stack {
  margin: 0;
}

.abt__stack-cta {
  margin-top: 28px;
}

/* 돌아가기 */
.abt__back-lead {
  margin-top: 10px;
}

.abt__back-cta {
  margin-top: 24px;
}

@media (max-width: 834px) {
  .abt__cols {
    grid-template-columns: 1fr;
  }

  .abt__cities {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .abt__cities {
    grid-template-columns: 1fr;
  }
}
</style>
