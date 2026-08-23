<script setup>
/*  SupportView.vue — 과제 ④ 요구사항 6 "본인의 추가 view" ②
 *
 *  apple.com 고객 지원 페이지의 뼈대(검색 · 제품 타일 · 주제별 문서 · 인기 주제 · 문의하기)에
 *  이 과정의 Hands on 과제 ①~⑧ 을 얹었습니다.
 *  각 과제의 "동작하는 결과물" 칸은 그 컴포넌트를 이 화면에서 직접 렌더링합니다.
 *  practice_weather/ 폴더는 import 만 하고 수정하지 않았습니다.
 */
import { ref, computed } from 'vue'

import Accordion from 'primevue/accordion'
import AccordionPanel from 'primevue/accordionpanel'
import AccordionHeader from 'primevue/accordionheader'
import AccordionContent from 'primevue/accordioncontent'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import InputText from 'primevue/inputtext'
import Tag from 'primevue/tag'
import Timeline from 'primevue/timeline'

import ApiPeek from '@/components/site/ApiPeek.vue'
import PracticeArchive from '@/components/site/PracticeArchive.vue'
import UnitToggler from '@/components/site/UnitToggler.vue'
import ThemeToggler from '@/components/site/ThemeToggler.vue'
import RevealSection from '@/components/site/RevealSection.vue'

// 과제 ①~③ 때 만든 원본 컴포넌트
import WeatherMockup from '@/components/practice_weather/WeatherMockup.vue'

import { routes } from '@/router'
import { handsOn, quickHelp } from '@/data/handsOnData'
import { useConfigStore } from '@/stores/configStore'
import { useFavoriteStore } from '@/stores/favoriteStore'
import { useWeatherStore } from '@/stores/weatherStore'
import { useClimateStore } from '@/stores/climateStore'

const configStore = useConfigStore()
const favoriteStore = useFavoriteStore()
const weatherStore = useWeatherStore()
const climateStore = useClimateStore()

const keyword = ref('')
const openPanels = ref([])

/** 검색어로 과제를 걸러낸다 (제목 · 요약 · 요구사항 · 파일 경로 전부 훑는다) */
const filteredHandsOn = computed(() => {
  const word = keyword.value.trim().toLowerCase()
  if (word === '') return handsOn

  return handsOn.filter((item) => {
    // 과제 ①~③ 처럼 단계로 묶인 항목은 그 안쪽 내용까지 함께 훑는다
    const stageText = (item.stages ?? []).flatMap((stage) => [
      stage.no,
      stage.title,
      stage.chapter,
      stage.summary,
      ...stage.requirements,
      ...stage.files,
    ])

    const haystack = [
      item.no,
      item.title,
      item.chapter,
      item.summary,
      ...(item.requirements ?? []),
      ...(item.files ?? []),
      ...stageText,
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(word)
  })
})

const filteredHelp = computed(() => {
  const word = keyword.value.trim().toLowerCase()
  if (word === '') return quickHelp
  return quickHelp.filter((item) => `${item.q} ${item.a}`.toLowerCase().includes(word))
})

// ①~③ 은 한 항목으로 합쳤지만 과제 자체는 8건이라 stages 를 세어 더한다
const doneCount = handsOn.reduce((sum, item) => sum + (item.stages?.length ?? 1), 0)

/** 화면에 뿌릴 라우트 표. router/index.js 가 export 한 routes 배열을 읽는다 */
const routeRows = routes.map((route) => ({
  path: route.path,
  name: String(route.name),
  // component 가 아직 함수로 남아 있으면 () => import() 로 쓴 라우트
  lazy: typeof route.component === 'function',
}))

const storeRows = computed(() => [
  { store: 'configStore', item: 'unit (state)', value: configStore.unit },
  { store: 'configStore', item: 'unitSymbol (getter)', value: configStore.unitSymbol },
  { store: 'configStore', item: 'theme (state · 추가)', value: configStore.theme },
  { store: 'configStore', item: 'isDark (getter · 추가)', value: String(configStore.isDark) },
  {
    store: 'favoriteStore',
    item: 'favoriteIds (state)',
    value: `[${favoriteStore.favoriteIds.join(', ')}]`,
  },
  { store: 'favoriteStore', item: 'count (getter)', value: String(favoriteStore.count) },
  {
    store: 'weatherStore',
    item: 'loadedCount (getter)',
    value: `${weatherStore.loadedCount}개 도시`,
  },
  { store: 'weatherStore', item: 'keyReady (getter)', value: String(weatherStore.keyReady) },
  {
    store: 'climateStore',
    item: 'loadedIds (getter)',
    value: `[${climateStore.loadedIds.join(', ')}]`,
  },
])

const envRows = [
  { key: 'VITE_APP_MODE', value: import.meta.env.VITE_APP_MODE },
  { key: 'VITE_OPENWEATHER_BASE', value: import.meta.env.VITE_OPENWEATHER_BASE },
  { key: 'VITE_OPENMETEO_BASE', value: import.meta.env.VITE_OPENMETEO_BASE },
  {
    key: 'VITE_OPENWEATHER_KEY',
    // 키 값 자체는 표로 넘기지 않고 여기서 문자열로 바꿔 버린다
    value: weatherStore.keyReady ? '설정됨 (••••••••, .env.local 에서만 읽음)' : '설정되지 않음',
  },
]

const buildSteps = [
  { cmd: 'npm run lint', desc: 'oxlint + eslint 로 전체 점검. Error 0 을 확인한다.' },
  {
    cmd: 'npm run build',
    desc: '.vue 파일들을 브라우저가 읽을 수 있는 정적 파일로 만들어 dist/ 에 넣는다.',
  },
  {
    cmd: 'npm run preview',
    desc: '빌드된 정적 파일로 서버를 띄워서, 배포 전에 실제 결과를 확인한다.',
  },
  { cmd: 'npm run build:staging', desc: '--mode staging · .env.staging 을 읽어서 빌드' },
  { cmd: 'npm run build:production', desc: '--mode production · .env.production 을 읽어서 빌드' },
]

function openAll() {
  openPanels.value = filteredHandsOn.value.map((item) => item.id)
}

function closeAll() {
  openPanels.value = []
}
</script>

<template>
  <!-- 1. 히어로 -->
  <section class="section section--tight sup__hero">
    <div class="wrap--narrow t-center">
      <p class="t-eyebrow">고객 지원</p>
      <h1 class="t-display">무엇을 도와드릴까요?</h1>
      <p class="t-lead sup__lead">
        Skala Weather 의 지원 문서이면서
        <strong>SKALA Vue.js 과정의 Hands on 과제 {{ doneCount }}건</strong>을 모아 둔 곳입니다.
        항목을 펼치면 강의자료의 요구사항과 그걸 구현한 파일이 나옵니다. 결과물은 그 아래에서 직접
        눌러 볼 수 있습니다.
      </p>

      <IconField class="sup__search">
        <InputIcon class="pi pi-search" />
        <InputText
          v-model="keyword"
          placeholder="과제 · 요구사항 · 파일 이름으로 검색 (예: Router, store, axios)"
          fluid
          aria-label="지원 문서 검색"
        />
        <InputIcon
          v-if="keyword"
          class="pi pi-times sup__search-clear"
          role="button"
          aria-label="검색어 지우기"
          @click="keyword = ''"
        />
      </IconField>
    </div>
  </section>

  <!-- 2. 과제 타일 -->
  <section class="section section--tight section--alt">
    <div class="wrap--wide">
      <div class="sup__grid">
        <a
          v-for="item in filteredHandsOn"
          :key="item.id"
          :href="`#${item.id}`"
          class="sup__tile"
          @click="openPanels = [item.id]"
        >
          <i :class="item.icon" class="sup__tile-icon"></i>
          <span class="sup__tile-no">{{ item.no }}</span>
          <span class="sup__tile-title">{{ item.title }}</span>
          <span class="sup__tile-chapter">{{ item.chapter }}</span>
        </a>
      </div>

      <p v-if="filteredHandsOn.length === 0" class="t-center t-body sup__empty">
        '{{ keyword }}' 와 맞는 과제를 찾지 못했습니다.
      </p>
    </div>
  </section>

  <!-- 3. 과제별 상세 -->
  <section class="section">
    <div class="wrap">
      <div class="sup__head">
        <h2 class="t-title">과제별 상세</h2>
        <div class="cta-row">
          <button type="button" class="link-chevron sup__link-btn" @click="openAll">
            모두 펼치기
          </button>
          <button type="button" class="link-chevron sup__link-btn" @click="closeAll">
            모두 접기
          </button>
        </div>
      </div>

      <Accordion v-model:value="openPanels" multiple lazy class="sup__acc">
        <AccordionPanel
          v-for="item in filteredHandsOn"
          :id="item.id"
          :key="item.id"
          :value="item.id"
        >
          <AccordionHeader>
            <span class="sup__acc-no">{{ item.no }}</span>
            <span class="sup__acc-title">{{ item.title }}</span>
            <Tag :value="item.day" severity="secondary" rounded class="sup__acc-tag" />
          </AccordionHeader>

          <AccordionContent>
            <p class="sup__summary">{{ item.summary }}</p>

            <!-- 과제 ①~③ 은 stages 안에 단계별로 들어 있다 -->
            <template v-if="item.stages">
              <div v-for="stage in item.stages" :key="stage.no" class="sup__stage">
                <h4 class="sup__h4 sup__stage-head">
                  {{ stage.no }} · {{ stage.title }}
                  <span class="sup__h4-note">{{ stage.chapter }} · {{ stage.day }}</span>
                </h4>
                <p class="sup__stage-sum">{{ stage.summary }}</p>
                <ul class="sup__list">
                  <li v-for="req in stage.requirements" :key="req">{{ req }}</li>
                </ul>
                <ul class="sup__files">
                  <li v-for="file in stage.files" :key="file">
                    <code>{{ file }}</code>
                  </li>
                </ul>
              </div>
            </template>

            <!-- 과제 ④~⑧ -->
            <template v-else>
              <h4 class="sup__h4">강의자료 요구사항 · {{ item.chapter }}</h4>
              <ul class="sup__list">
                <li v-for="req in item.requirements" :key="req">{{ req }}</li>
              </ul>

              <h4 class="sup__h4">구현한 파일</h4>
              <ul class="sup__files">
                <li v-for="file in item.files" :key="file">
                  <code>{{ file }}</code>
                </li>
              </ul>
            </template>

            <!-- 추가한 API 목록 (과제 ⑥ 전용) -->
            <template v-if="item.apis">
              <h4 class="sup__h4">붙인 API {{ item.apis.length }}종</h4>
              <div v-for="api in item.apis" :key="api.name" class="sup__api">
                <p class="sup__api-name">{{ api.name }}</p>
                <p class="sup__api-path">
                  <code>{{ api.path }}</code>
                </p>
                <p class="sup__api-use">{{ api.use }}</p>
              </div>
            </template>

            <!-- 라이브러리 선택 근거 (과제 ⑦ 전용) -->
            <template v-if="item.library">
              <h4 class="sup__h4">선택한 라이브러리 — {{ item.library.picked }}</h4>
              <p class="sup__mine">{{ item.library.why }}</p>

              <h4 class="sup__h4">
                쓴 곳과 고른 이유
                <span class="sup__h4-note">가져다 쓴 컴포넌트별로</span>
              </h4>
              <div class="sup__lib">
                <div v-for="comp in item.library.components" :key="comp.name" class="sup__lib-row">
                  <p class="sup__lib-name">{{ comp.name }}</p>
                  <p class="sup__lib-where">{{ comp.where }}</p>
                  <p class="sup__lib-why">{{ comp.reason }}</p>
                </div>
              </div>
            </template>

            <!-- 라이브 데모 -->
            <h4 class="sup__h4">
              동작하는 결과물
              <span class="sup__h4-note">이 화면에서 직접 렌더링한 컴포넌트입니다</span>
            </h4>

            <div class="sup__demo">
              <!-- 과제 ①②③ — practice_weather 폴더의 원본 -->
              <div v-if="item.demo === 'mockup'" class="sup__legacy">
                <p class="t-small sup__legacy-note">
                  아래는 <code>src/components/practice_weather/</code> 의 원본 컴포넌트입니다. 이후
                  과제에서 새 화면을 따로 만들었기 때문에, 이 폴더는 제출 시점의 모습 그대로
                  두었습니다. 상세보기를 누르면 <code>window.alert()</code> 이 뜨는데, 과제 ④ 에서
                  이걸 <code>router.push</code> 로 바꾸는 것이 요구사항이었습니다.
                </p>
                <WeatherMockup />
              </div>

              <!-- 과제 ④ — 라우트 표 -->
              <div v-else-if="item.demo === 'router'">
                <p class="t-small sup__demo-note">
                  아래 표는 <code>router/index.js</code> 가 export 한 <code>routes</code> 배열을
                  읽어서 그린 것입니다.
                </p>
                <table class="sup__table">
                  <thead>
                    <tr>
                      <th>경로</th>
                      <th>이름</th>
                      <th>로딩</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in routeRows" :key="row.name">
                      <td>
                        <code>{{ row.path }}</code>
                      </td>
                      <td>{{ row.name }}</td>
                      <td>
                        <Tag
                          :value="row.lazy ? '지연 로딩' : '즉시 로딩'"
                          :severity="row.lazy ? 'success' : 'secondary'"
                          rounded
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div class="cta-row sup__demo-cta">
                  <RouterLink to="/city/seoul" class="link-chevron"
                    >동적 경로 열어보기 (/city/seoul)</RouterLink
                  >
                  <RouterLink to="/여기는없는주소" class="link-chevron"
                    >Catch-all 걸어보기</RouterLink
                  >
                </div>
              </div>

              <!-- 과제 ⑤ — 스토어 실시간 상태 -->
              <div v-else-if="item.demo === 'store'">
                <p class="t-small sup__demo-note">
                  아래 값은 지금 스토어에 들어 있는 값입니다. 표 위의 버튼으로 단위나 테마를 바꾸면
                  표도 바로 따라 바뀝니다.
                </p>
                <div class="sup__store-ctl">
                  <UnitToggler />
                  <ThemeToggler />
                  <button
                    type="button"
                    class="btn-pill btn-pill--sm"
                    @click="favoriteStore.clear()"
                  >
                    관심 도시 비우기
                  </button>
                </div>
                <table class="sup__table">
                  <thead>
                    <tr>
                      <th>스토어</th>
                      <th>항목</th>
                      <th>현재 값</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in storeRows" :key="`${row.store}-${row.item}`">
                      <td>
                        <code>{{ row.store }}</code>
                      </td>
                      <td>{{ row.item }}</td>
                      <td class="sup__table-val">{{ row.value }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <!-- 과제 ⑥ — API 원본 응답 -->
              <ApiPeek v-else-if="item.demo === 'axios'" />

              <!-- 과제 ⑧ — 환경 변수 · 빌드 -->
              <div v-else-if="item.demo === 'deploy'">
                <p class="t-small sup__demo-note">
                  <code>import.meta.env</code> 로 실제 읽히고 있는 값입니다. 키 자체는 화면에 찍지
                  않고 "설정됨" 여부만 보여줍니다.
                </p>
                <table class="sup__table">
                  <thead>
                    <tr>
                      <th>환경 변수</th>
                      <th>값</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in envRows" :key="row.key">
                      <td>
                        <code>{{ row.key }}</code>
                      </td>
                      <td class="sup__table-val">{{ row.value }}</td>
                    </tr>
                  </tbody>
                </table>

                <h4 class="sup__h4">빌드 · 배포 순서</h4>
                <Timeline :value="buildSteps" class="sup__timeline">
                  <template #content="{ item: step }">
                    <p class="sup__step-cmd">
                      <code>{{ step.cmd }}</code>
                    </p>
                    <p class="sup__step-desc">{{ step.desc }}</p>
                  </template>
                </Timeline>
              </div>
            </div>

            <!-- 트러블슈팅 -->
            <h4 class="sup__h4">
              막혔던 곳
              <span class="sup__h4-note">{{ item.troubles.length }}건</span>
            </h4>
            <div v-if="item.troubles.length > 0">
              <div v-for="(trouble, index) in item.troubles" :key="index" class="sup__trouble">
                <p class="sup__trouble-q">
                  <span class="sup__trouble-mark">증상</span>{{ trouble.q }}
                </p>
                <p class="sup__trouble-a">
                  <span class="sup__trouble-mark">원인과 해결</span>{{ trouble.a }}
                </p>
              </div>
            </div>
            <p v-else class="sup__todo">
              기록해 둔 것이 없습니다. <code>src/data/handsOnData.js</code> 의
              <code>troubles</code> 배열에 <code>{{ '{ q, a }' }}</code> 형태로 추가하면 여기에
              쌓입니다.
            </p>
          </AccordionContent>
        </AccordionPanel>
      </Accordion>
    </div>
  </section>

  <!-- 4. 문법 실습 아카이브 -->
  <RevealSection>
    <section class="section section--alt">
      <div class="wrap">
        <h2 class="t-title">문법 실습 아카이브</h2>
        <p class="t-body sup__archive-lead">
          1~3일차에 문법을 하나씩 확인하려고 만든 컴포넌트들입니다.
          <code>src/components/</code> 에 있는 원본을 수정 없이 불러왔고, 묶음을 펼칠 때 처음
          렌더링됩니다.
        </p>
        <PracticeArchive />
      </div>
    </section>
  </RevealSection>

  <!-- 5. 자주 묻는 질문 -->
  <RevealSection>
    <section class="section">
      <div class="wrap--narrow">
        <h2 class="t-title">자주 묻는 질문</h2>
        <Accordion :value="[]" multiple class="sup__faq">
          <AccordionPanel
            v-for="(help, index) in filteredHelp"
            :key="index"
            :value="`faq-${index}`"
          >
            <AccordionHeader>{{ help.q }}</AccordionHeader>
            <AccordionContent>
              <p class="sup__faq-a">{{ help.a }}</p>
            </AccordionContent>
          </AccordionPanel>
        </Accordion>
      </div>
    </section>
  </RevealSection>

  <!-- 6. 제출 정보 -->
  <RevealSection>
    <section class="section section--dark">
      <div class="wrap--narrow t-center">
        <p class="t-eyebrow">제출</p>
        <h2 class="t-title t-on-dark">아직 남은 질문</h2>
        <p class="t-body t-on-dark-2 sup__contact-lead">
          이 프로젝트에 대한 질문과 답변은 Q&amp;A 노트에 모아 두었습니다.
        </p>
        <div class="cta-row cta-row--center sup__contact-cta">
          <RouterLink to="/qna" class="btn-pill">Q&amp;A 노트 보기</RouterLink>
          <RouterLink to="/about" class="link-chevron">서비스 소개</RouterLink>
        </div>
      </div>
    </section>
  </RevealSection>
</template>

<style scoped>
.sup__hero {
  padding-top: 68px;
}

.sup__lead {
  margin: 18px auto 0;
  max-width: 640px;
}

.sup__search {
  display: block;
  margin: 28px auto 0;
  max-width: 560px;
}

.sup__search-clear {
  cursor: pointer;
  pointer-events: auto;
}

/* 타일 */
.sup__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.sup__tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 26px 16px;
  border-radius: var(--r-card);
  background: var(--bg-elev);
  border: 1px solid var(--hairline);
  color: var(--text);
  text-decoration: none;
  text-align: center;
  transition: transform 0.2s ease;
}

.sup__tile:hover {
  transform: translateY(-3px);
  text-decoration: none;
}

.sup__tile-icon {
  font-size: 24px;
  color: var(--accent);
  margin-bottom: 8px;
}

.sup__tile-no {
  font-size: 12px;
  color: var(--text-3);
}

.sup__tile-title {
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.sup__tile-chapter {
  font-size: 11px;
  color: var(--text-3);
}

.sup__empty {
  padding: 40px 0 0;
}

/* 아코디언 */
.sup__head {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 22px;
}

.sup__link-btn {
  background: none;
  border: 0;
  padding: 0;
  cursor: pointer;
  font-size: 15px;
}

.sup__acc-no {
  font-size: 13px;
  color: var(--text-3);
  margin-right: 10px;
}

.sup__acc-title {
  font-size: 18px;
  font-weight: 600;
}

.sup__acc-tag {
  margin-left: 10px;
  font-size: 11px;
}

.sup__summary {
  font-size: 17px;
  color: var(--text-2);
  margin-bottom: 6px;
}

.sup__h4 {
  margin: 30px 0 10px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--text-3);
}

.sup__h4-note {
  margin-left: 8px;
  font-weight: 400;
  text-transform: none;
  letter-spacing: 0;
}

/* 단계로 묶인 과제 (①~③) 의 단계 한 칸 */
.sup__stage {
  padding-left: 14px;
  border-left: 2px solid var(--hairline);
}

.sup__stage + .sup__stage {
  margin-top: 26px;
}

.sup__stage-head {
  text-transform: none;
  letter-spacing: -0.01em;
  font-size: 15px;
  color: var(--text);
}

.sup__stage-sum {
  margin: 6px 0 10px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--text-2);
}

.sup__list,
.sup__files {
  margin: 0;
  padding-left: 18px;
  font-size: 15px;
  line-height: 1.65;
  color: var(--text-2);
}

.sup__files {
  list-style: none;
  padding-left: 0;
}

.sup__files li + li {
  margin-top: 4px;
}

.sup__stage .sup__files {
  margin-top: 8px;
}

code {
  font-family: 'SF Mono', ui-monospace, Menlo, Consolas, monospace;
  font-size: 0.88em;
  padding: 2px 6px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--text) 8%, transparent);
}

.sup__mine {
  font-size: 15px;
  line-height: 1.6;
  color: var(--text);
}

.sup__todo {
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-3);
  padding: 12px 14px;
  border: 1px dashed var(--hairline-strong);
  border-radius: 12px;
}

/* API 목록 */
.sup__api {
  padding: 14px 0;
  border-top: 1px solid var(--hairline);
}

.sup__api-name {
  font-size: 15px;
  font-weight: 600;
}

.sup__api-path {
  margin-top: 4px;
}

.sup__api-use {
  margin-top: 4px;
  font-size: 14px;
  color: var(--text-2);
}

/* 라이브러리 표 */
.sup__lib-row {
  display: grid;
  grid-template-columns: 220px 160px 1fr;
  gap: 14px;
  padding: 13px 0;
  border-top: 1px solid var(--hairline);
}

.sup__lib-name {
  font-size: 14px;
  font-weight: 600;
}

.sup__lib-where {
  font-size: 13px;
  color: var(--text-3);
}

.sup__lib-why {
  font-size: 14px;
  color: var(--text-2);
  line-height: 1.55;
}

/* 데모 */
.sup__demo {
  padding: 22px;
  border-radius: var(--r-card);
  background: var(--bg-alt);
  border: 1px solid var(--hairline);
}

.sup__demo-note,
.sup__legacy-note {
  margin-bottom: 16px;
  line-height: 1.6;
}

.sup__demo-cta {
  margin-top: 16px;
}

.sup__legacy {
  font-size: 15px;
}

.sup__legacy :deep(h3) {
  font-size: 17px;
  font-weight: 600;
  margin: 0 0 14px;
}

.sup__legacy :deep(input) {
  padding: 8px 12px;
  border: 1px solid var(--hairline-strong);
  border-radius: 10px;
  background: var(--bg);
  color: var(--text);
  font-size: 14px;
  width: 100%;
  max-width: 320px;
}

.sup__legacy :deep(.status-bar) {
  margin-top: 14px;
  font-size: 13px;
  color: var(--text-3);
}

.sup__store-ctl {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-bottom: 18px;
}

/* 표 */
.sup__table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.sup__table th {
  text-align: left;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-3);
  padding: 8px 10px 8px 0;
  border-bottom: 1px solid var(--hairline-strong);
}

.sup__table td {
  padding: 9px 10px 9px 0;
  border-bottom: 1px solid var(--hairline);
  vertical-align: top;
}

.sup__table-val {
  font-variant-numeric: tabular-nums;
  color: var(--text-2);
}

.sup__timeline :deep(.p-timeline-event-opposite) {
  display: none;
}

.sup__step-cmd {
  font-size: 14px;
}

.sup__step-desc {
  margin-top: 3px;
  font-size: 13px;
  color: var(--text-3);
  padding-bottom: 14px;
}

/* 트러블슈팅 */
.sup__trouble {
  padding: 16px 0;
  border-top: 1px solid var(--hairline);
}

.sup__trouble-mark {
  display: inline-block;
  margin-right: 9px;
  padding: 2px 9px;
  border-radius: var(--r-pill);
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--accent);
  font-size: 11px;
  font-weight: 600;
  vertical-align: 1px;
}

.sup__trouble-q {
  font-size: 15px;
  font-weight: 600;
  line-height: 1.6;
}

.sup__trouble-a {
  margin-top: 8px;
  font-size: 15px;
  line-height: 1.65;
  color: var(--text-2);
}

/* 아카이브 · FAQ */
.sup__archive-lead {
  margin: 10px 0 26px;
  max-width: 660px;
}

.sup__faq {
  margin-top: 22px;
}

.sup__faq-a {
  font-size: 15px;
  line-height: 1.65;
  color: var(--text-2);
}

.sup__contact-lead {
  margin: 12px auto 0;
  max-width: 520px;
}

.sup__contact-cta {
  margin-top: 26px;
}

@media (max-width: 980px) {
  .sup__grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .sup__lib-row {
    grid-template-columns: 1fr;
    gap: 3px;
  }
}
</style>
