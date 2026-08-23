<script setup>
/*  WeatherDetailView.vue — 과제 ③ 요구사항 4번
 *
 *  요구사항 4 : "Router 동적 경로 매칭에 해당되는 도시ID(cityId)를 기반으로
 *  Mount 시점에 도시 객체를 선택한다". route.params.cityId 로 도시를 찾고,
 *  데이터는 onMounted 에서 부릅니다. 돔은 이미 그려져 있고 데이터만 비어 있어서입니다 (3일차 §9).
 *  화면 순서는 apple.com 제품 페이지를 따랐습니다.
 *
 *  ⚠️ 여기서 한 번 막혔던 부분
 *    도시 A 상세에서 하단 "다음 도시" 링크로 도시 B 로 넘어가면 화면이 안 바뀌었습니다.
 *    같은 컴포넌트라 Vue 가 재사용해서 onMounted 가 다시 안 돌기 때문이었습니다.
 *    route.params.cityId 를 watch 해서 바뀔 때도 다시 부르도록 했습니다.
 */
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import Breadcrumb from 'primevue/breadcrumb'
import Tabs from 'primevue/tabs'
import TabList from 'primevue/tablist'
import Tab from 'primevue/tab'
import TabPanels from 'primevue/tabpanels'
import TabPanel from 'primevue/tabpanel'
import Skeleton from 'primevue/skeleton'
import Message from 'primevue/message'
import Tag from 'primevue/tag'
import Popover from 'primevue/popover'
import { useToast } from 'primevue/usetoast'

import LandmarkArt from '@/components/weather/LandmarkArt.vue'
import ClimateChart from '@/components/weather/ClimateChart.vue'
import MetricBar from '@/components/weather/MetricBar.vue'
import ForecastStrip from '@/components/weather/ForecastStrip.vue'
import AirQualityPanel from '@/components/weather/AirQualityPanel.vue'
import TechSpecs from '@/components/weather/TechSpecs.vue'
import RevealSection from '@/components/site/RevealSection.vue'

import { cities, findCity } from '@/data/cityData'
import { BENCHMARK_SCALE } from '@/data/benchmarkScale'
import { useWeatherStore } from '@/stores/weatherStore'
import { useClimateStore } from '@/stores/climateStore'
import { useConfigStore } from '@/stores/configStore'
import { useFavoriteStore } from '@/stores/favoriteStore'

const route = useRoute()
const router = useRouter()
const toast = useToast()

const weatherStore = useWeatherStore()
const climateStore = useClimateStore()
const configStore = useConfigStore()
const favoriteStore = useFavoriteStore()

// 주소의 :cityId 로 고른 도시 객체 (동적 경로 매칭)
const city = ref(null)

const weather = computed(() => (city.value ? weatherStore.current[city.value.id] : null))
const forecast = computed(() => (city.value ? (weatherStore.forecast[city.value.id] ?? []) : []))
const air = computed(() => (city.value ? (weatherStore.air[city.value.id] ?? null) : null))
const climate = computed(() => (city.value ? climateStore.get(city.value.id) : null))
const stats = computed(() => climate.value?.stats ?? null)

const isClimateLoading = computed(() =>
  city.value ? climateStore.isLoading(city.value.id) : false,
)
const isWeatherLoading = computed(() =>
  city.value ? weatherStore.isLoading(city.value.id) : false,
)

const isSaved = computed(() => (city.value ? favoriteStore.isFavorite(city.value.id) : false))

const breadcrumbHome = { icon: 'pi pi-home', route: '/' }
const breadcrumbItems = computed(() => [
  { label: '도시', route: '/compare' },
  { label: city.value?.country ?? '' },
  { label: city.value?.name ?? '' },
])

const sections = [
  { id: 'overview', label: '개요' },
  { id: 'climate', label: '기후' },
  { id: 'charts', label: '그래프' },
  { id: 'landmarks', label: '랜드마크' },
  { id: 'forecast', label: '예보' },
  { id: 'specs', label: '사양' },
]

/** 다음에 볼 도시 두 곳 (apple.com 하단 "다른 제품 보기") */
const otherCities = computed(() => {
  if (!city.value) return []
  const index = cities.findIndex((item) => item.id === city.value.id)
  return [cities[(index + 1) % cities.length], cities[(index + 2) % cities.length]]
})

/** 좌표를 사람이 읽는 표기로 바꾼다 */
function formatCoords(lat, lon) {
  const ns = lat >= 0 ? '북위' : '남위'
  const ew = lon >= 0 ? '동경' : '서경'
  return `${ns} ${Math.abs(lat)}° · ${ew} ${Math.abs(lon)}°`
}

const specItems = computed(() => {
  if (!city.value) return []
  const s = stats.value
  return [
    { label: '기후 구분', value: city.value.climateType },
    { label: '좌표', value: formatCoords(city.value.lat, city.value.lon) },
    { label: '시간대', value: city.value.tz },
    {
      label: '관측 기간',
      value: s ? `${s.sampleFrom} ~ ${s.sampleTo}` : null,
      note: s ? `일별 기록 ${s.sampleDays.toLocaleString()}일치를 평균했습니다` : '',
    },
    { label: '연평균 기온', value: s ? configStore.formatTemp(s.yearMean) : null },
    {
      label: '연교차',
      value: s ? configStore.formatDelta(s.annualRange) : null,
      note: '최난월 평균 − 최한월 평균',
    },
    {
      label: '가장 더운 달',
      value: s
        ? `${s.warmestMonth.label} · 평균 ${configStore.formatTemp(s.warmestMonth.avgMean)}`
        : null,
    },
    {
      label: '가장 추운 달',
      value: s
        ? `${s.coldestMonth.label} · 평균 ${configStore.formatTemp(s.coldestMonth.avgMean)}`
        : null,
    },
    { label: '3년 최고 기록', value: s ? configStore.formatTemp(s.recordHigh) : null },
    { label: '3년 최저 기록', value: s ? configStore.formatTemp(s.recordLow) : null },
    {
      label: '연 강수량',
      value: s ? `${s.annualRain.toLocaleString()}mm` : null,
      note: 'ERA5 재분석 격자값이라 관측소 평년값보다 높게 나오는 편입니다',
    },
    { label: '연 강수일수', value: s ? `${s.rainDays}일` : null, note: '하루 1mm 이상 내린 날' },
    { label: '가기 좋은 때', value: city.value.bestMonths },
    { label: '주의할 점', value: city.value.watchOut },
  ]
})

/** 이 도시의 데이터 전부를 불러온다 */
function loadCity(cityId) {
  const found = findCity(cityId)
  city.value = found ?? null

  if (!found) return

  // 실시간(현재·예보·대기질)과 기후 통계는 서로 다른 API 라 따로 부른다
  weatherStore.loadDetail(found)
  climateStore.load(found)
}

/*  도시 전환기.
 *  apple.com 서브내비는 제품 이름을 누르면 같은 라인의 다른 제품으로 건너뛸 수 있습니다.
 *  그 자리를 여섯 도시 목록으로 채웠습니다.
 */
const cityPicker = ref(null)

function toggleCityPicker(event) {
  cityPicker.value.toggle(event)
}

/** 전환기가 열릴 때만 여섯 도시 현재 날씨를 부른다 (store 가 캐시하므로 두 번은 안 부름) */
function onPickerShow() {
  weatherStore.loadAllCurrent(cities)
}

function pickCity(nextId) {
  if (nextId === city.value.id) {
    cityPicker.value.hide() // 지금 보고 있는 도시를 고른 경우엔 닫기만 한다
    return
  }
  router.push(`/city/${nextId}`) // 닫는 건 아래 watch 가 맡는다
}

function toggleFavorite() {
  const nowSaved = favoriteStore.toggle(city.value.id)
  toast.add({
    severity: nowSaved ? 'success' : 'info',
    summary: nowSaved ? '관심 도시에 담았습니다' : '관심 도시에서 뺐습니다',
    detail: city.value.name,
    life: 2000,
  })
}

// Mount 시점에 데이터 선택 (요구사항 4)
onMounted(() => {
  loadCity(route.params.cityId)
})

// 같은 컴포넌트를 재사용하는 도시 간 이동에서도 다시 불러오도록
watch(
  () => route.params.cityId,
  (nextId) => {
    if (!nextId) return
    // 전환기로 넘어온 경우 여기서 닫는다.
    // (pickCity 안에서 닫으면 바로 뒤의 화면 전환에 묻혀서 그대로 열려 있다)
    cityPicker.value?.hide()
    loadCity(nextId)
  },
)
</script>

<template>
  <!-- 주소에 없는 도시 id 를 넣은 경우 -->
  <section v-if="!city" class="section">
    <div class="wrap--narrow t-center">
      <h1 class="t-display">해당 도시가 없습니다.</h1>
      <p class="t-lead detail__miss">
        주소에 적힌 <code>{{ route.params.cityId }}</code> 와 맞는 도시를 찾지 못했습니다.
      </p>
      <div class="cta-row cta-row--center">
        <RouterLink to="/" class="btn-pill">전체 도시 보기</RouterLink>
      </div>
    </div>
  </section>

  <template v-else>
    <!-- 고정 서브 내비 (apple.com 제품 페이지 상단 바) -->
    <div class="subnav">
      <div class="subnav__inner">
        <button
          type="button"
          class="subnav__name"
          aria-haspopup="true"
          :aria-label="`${city.name} — 다른 도시로 바꾸기`"
          @click="toggleCityPicker"
        >
          {{ city.name }}
          <i class="pi pi-chevron-down subnav__caret"></i>
        </button>

        <Popover ref="cityPicker" class="cityp" @show="onPickerShow">
          <p class="cityp__title">도시 바꾸기</p>
          <div class="cityp__grid">
            <button
              v-for="option in cities"
              :key="option.id"
              type="button"
              class="cityp__item"
              :class="{ 'cityp__item--on': option.id === city.id }"
              @click="pickCity(option.id)"
            >
              <LandmarkArt
                :art="option.landmarks[0].art"
                :from="option.hero.from"
                :via="option.hero.via"
                :to="option.hero.to"
                ratio="4 / 3"
                fit="contain"
              />
              <span class="cityp__name">
                {{ option.name }}
                <i v-if="option.id === city.id" class="pi pi-check"></i>
              </span>
              <span v-if="weatherStore.current[option.id]" class="cityp__temp">
                {{ configStore.formatTemp(weatherStore.current[option.id].temp) }}
              </span>
              <span v-else class="cityp__temp">&nbsp;</span>
            </button>
          </div>
        </Popover>
        <nav class="subnav__links" aria-label="이 페이지 목차">
          <a v-for="section in sections" :key="section.id" :href="`#${section.id}`">
            {{ section.label }}
          </a>
        </nav>
        <div class="subnav__actions">
          <button
            type="button"
            class="subnav__fav"
            :class="{ 'subnav__fav--on': isSaved }"
            @click="toggleFavorite"
          >
            <i :class="isSaved ? 'pi pi-heart-fill' : 'pi pi-heart'"></i>
            {{ isSaved ? '관심 등록됨' : '관심 등록' }}
          </button>
          <RouterLink
            :to="{ path: '/compare', query: { focus: city.id } }"
            class="btn-pill btn-pill--sm"
          >
            비교하기
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- 히어로 -->
    <section
      id="overview"
      class="dhero"
      :style="{
        backgroundImage: `linear-gradient(to bottom, ${city.hero.from} 0%, ${city.hero.via} 54%, ${city.hero.to} 100%)`,
      }"
    >
      <!-- apple.com 제품 히어로처럼 글자를 위에, 랜드마크를 아래에 둔다 -->
      <div class="dhero__art">
        <LandmarkArt :art="city.landmarks[0].art" ratio="auto" fit="contain" bare />
      </div>
      <div class="dhero__veil"></div>

      <div class="dhero__body">
        <p class="dhero__country">{{ city.country }} · {{ city.climateType }}</p>
        <h1 class="t-hero dhero__title">{{ city.tagline }}</h1>
        <p class="dhero__sub">{{ city.subline }}</p>

        <div class="dhero__now">
          <Skeleton
            v-if="isWeatherLoading && !weather"
            width="12rem"
            height="2.4rem"
            border-radius="14px"
          />
          <template v-else-if="weather">
            <span class="dhero__temp">{{ configStore.formatTemp(weather.temp) }}</span>
            <span class="dhero__meta">
              지금 {{ weather.status }} · 체감 {{ configStore.formatTemp(weather.feelsLike) }} ·
              습도 {{ weather.humidity }}%
            </span>
          </template>
          <span v-else class="dhero__meta">실시간 날씨를 불러오지 못했습니다.</span>
        </div>
      </div>
    </section>

    <!-- 대표 수치 -->
    <RevealSection>
      <section id="climate" class="section anchor">
        <div class="wrap--narrow t-center">
          <p class="t-eyebrow">{{ city.name }}의 연교차</p>

          <Skeleton
            v-if="isClimateLoading && !stats"
            width="14rem"
            height="5rem"
            class="detail__skel"
          />
          <template v-else-if="stats">
            <p class="t-metric detail__metric" :style="{ color: city.accent }">
              {{ configStore.convertDelta(stats.annualRange) }}
              <span class="detail__metric-unit">{{ configStore.unitSymbol }}</span>
            </p>
            <p class="t-lead detail__metric-note">
              가장 더운 <strong>{{ stats.warmestMonth.label }}</strong> 평균
              {{ configStore.formatTemp(stats.warmestMonth.avgMean) }} 에서 가장 추운
              <strong>{{ stats.coldestMonth.label }}</strong> 평균
              {{ configStore.formatTemp(stats.coldestMonth.avgMean) }} 까지.<br />
              {{ city.signatureNote }}
            </p>
          </template>
          <Message v-else severity="warn" :closable="false">
            {{ climateStore.errorMessage || '기후 기록을 불러오는 중입니다.' }}
          </Message>
        </div>
      </section>
    </RevealSection>

    <!-- 벤치마크 막대 -->
    <RevealSection>
      <section class="section section--alt">
        <div class="wrap">
          <h2 class="t-title detail__h2">1년을 숫자로.</h2>
          <p class="t-body detail__h2-sub">
            2022~2024년 일별 기록을 세어 한 해 치로 환산한 값입니다. 막대가 끝까지 찬 길이(100%)는
            여섯 도시를 통틀어 나올 수 있는 최대치로 고정해 두었습니다.
          </p>

          <div v-if="stats" class="detail__bars">
            <MetricBar
              label="연교차"
              :value="configStore.convertDelta(stats.annualRange)"
              :max="configStore.convertDelta(BENCHMARK_SCALE.annualRange)"
              :unit="configStore.unitSymbol"
              :accent="city.accent"
              :highlight="city.signatureStat === 'annualRange'"
              note="최난월 평균 − 최한월 평균"
            />
            <MetricBar
              label="쾌적일수"
              :value="stats.comfortDays"
              :max="BENCHMARK_SCALE.comfortDays"
              unit="일"
              accent="#34c759"
              :highlight="city.signatureStat === 'comfortDays'"
              note="하루 평균 기온이 15~25℃ 인 날"
            />
            <MetricBar
              label="폭염일수"
              :value="stats.hotDays"
              :max="BENCHMARK_SCALE.hotDays"
              unit="일"
              accent="#ff6b35"
              :highlight="city.signatureStat === 'hotDays'"
              note="한낮 최고 33℃ 이상"
            />
            <MetricBar
              label="결빙일수"
              :value="stats.frostDays"
              :max="BENCHMARK_SCALE.frostDays"
              unit="일"
              accent="#5e5ce6"
              :highlight="city.signatureStat === 'frostDays'"
              note="최저 0℃ 이하"
            />
            <MetricBar
              label="강수일수"
              :value="stats.rainDays"
              :max="BENCHMARK_SCALE.rainDays"
              unit="일"
              accent="#64d2ff"
              :highlight="city.signatureStat === 'rainDays'"
              note="하루 1mm 이상"
            />
            <MetricBar
              label="연 강수량"
              :value="stats.annualRain"
              :max="BENCHMARK_SCALE.annualRain"
              unit="mm"
              accent="#32ade6"
            />
          </div>

          <div v-else class="detail__bars">
            <Skeleton v-for="n in 6" :key="n" height="3.2rem" class="detail__skel-bar" />
          </div>
        </div>
      </section>
    </RevealSection>

    <!-- 그래프 -->
    <RevealSection>
      <section id="charts" class="section anchor">
        <div class="wrap">
          <h2 class="t-title detail__h2">열두 달의 모양.</h2>
          <p class="t-body detail__h2-sub">
            막대 하나가 그 달의 평균 최저~평균 최고입니다. 위의 온도 단위(℃/℉)를 바꾸면 그래프도
            같이 바뀝니다.
          </p>

          <!-- 탭 전환과 키보드 이동을 직접 짜지 않으려고 PrimeVue Tabs 를 썼다 -->
          <Tabs value="temp" class="detail__tabs">
            <TabList>
              <Tab value="temp">기온</Tab>
              <Tab value="rain">강수량</Tab>
            </TabList>
            <TabPanels>
              <TabPanel value="temp">
                <ClimateChart
                  v-if="climate"
                  :monthly="climate.monthly"
                  :accent="city.accent"
                  mode="band"
                  height="380px"
                />
                <Skeleton v-else height="380px" />
              </TabPanel>
              <TabPanel value="rain">
                <ClimateChart
                  v-if="climate"
                  :monthly="climate.monthly"
                  :accent="city.accent"
                  mode="rain"
                  height="380px"
                />
                <Skeleton v-else height="380px" />
              </TabPanel>
            </TabPanels>
          </Tabs>
        </div>
      </section>
    </RevealSection>

    <!-- 랜드마크 -->
    <RevealSection>
      <section id="landmarks" class="section section--dark anchor">
        <div class="wrap--wide">
          <h2 class="t-title t-on-dark detail__h2">이 도시의 얼굴.</h2>
          <p class="t-body t-on-dark-2 detail__h2-sub">
            전부 직접 그린 도형입니다. 배경 색은 이 페이지 히어로와 같은 색을 씁니다.
          </p>

          <div class="detail__gallery">
            <figure v-for="landmark in city.landmarks" :key="landmark.id" class="lcard">
              <LandmarkArt
                :art="landmark.art"
                :from="city.hero.from"
                :via="city.hero.via"
                :to="city.hero.to"
                ratio="1 / 1"
              />
              <figcaption class="lcard__cap">
                <h3 class="lcard__name">{{ landmark.name }}</h3>
                <p class="lcard__desc">{{ landmark.desc }}</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </RevealSection>

    <!-- 예보 + 대기질 -->
    <RevealSection>
      <section id="forecast" class="section section--alt anchor">
        <div class="wrap">
          <ForecastStrip v-if="forecast.length > 0" :forecast="forecast" :accent="city.accent" />
          <div v-else-if="isWeatherLoading" class="stack">
            <Skeleton width="14rem" height="1.8rem" />
            <Skeleton height="9rem" />
          </div>
          <Message v-else severity="warn" :closable="false">
            예보를 불러오지 못했습니다. {{ weatherStore.errorMessage }}
          </Message>

          <div class="detail__air">
            <h3 class="t-head detail__air-title">
              지금 이 도시의 공기
              <Tag v-if="air" :value="`AQI ${air.aqi}`" severity="secondary" rounded />
            </h3>
            <AirQualityPanel :air="air" />
          </div>
        </div>
      </section>
    </RevealSection>

    <!-- 기술 사양 -->
    <RevealSection>
      <section id="specs" class="section anchor">
        <div class="wrap">
          <Breadcrumb :home="breadcrumbHome" :model="breadcrumbItems" class="detail__crumb">
            <template #item="{ item }">
              <RouterLink v-if="item.route" :to="item.route" class="detail__crumb-link">
                <i v-if="item.icon" :class="item.icon"></i>
                <span v-if="item.label">{{ item.label }}</span>
              </RouterLink>
              <span v-else class="detail__crumb-text">{{ item.label }}</span>
            </template>
          </Breadcrumb>

          <TechSpecs :title="`${city.name} 기술 사양`" :items="specItems" />
        </div>
      </section>
    </RevealSection>

    <!-- 다음 도시 -->
    <section class="section section--alt">
      <div class="wrap">
        <h2 class="t-title detail__h2">다른 도시 살펴보기.</h2>
        <div class="grid-2 detail__next">
          <button
            v-for="other in otherCities"
            :key="other.id"
            type="button"
            class="ncard"
            @click="router.push(`/city/${other.id}`)"
          >
            <LandmarkArt
              :art="other.landmarks[0].art"
              :from="other.hero.from"
              :via="other.hero.via"
              :to="other.hero.to"
              ratio="16 / 10"
              fit="contain"
            />
            <span class="ncard__name">{{ other.name }}</span>
            <span class="ncard__line">{{ other.signatureNote }}</span>
          </button>
        </div>
      </div>
    </section>
  </template>
</template>

<style scoped>
.anchor {
  scroll-margin-top: 100px;
}

.detail__miss {
  margin: 14px 0 24px;
}

/* ── 서브 내비 ─────────────────────────────────────────────────────── */
.subnav {
  position: sticky;
  top: var(--nav-h);
  z-index: 80;
  background: var(--subnav-bg);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  border-bottom: 1px solid var(--hairline);
}

.subnav__inner {
  max-width: var(--w-wide);
  margin: 0 auto;
  height: 52px;
  padding: 0 22px;
  display: flex;
  align-items: center;
  gap: 20px;
}

.subnav__name {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 0;
  border: 0;
  background: none;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: var(--text);
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
}

.subnav__caret {
  font-size: 11px;
  color: var(--text-3);
  transition: transform 0.2s ease;
}

.subnav__name:hover .subnav__caret {
  color: var(--text);
  transform: translateY(1px);
}

.subnav__links {
  display: flex;
  gap: 20px;
  margin-left: auto;
  overflow-x: auto;
}

.subnav__links a {
  font-size: 13px;
  color: var(--text-2);
  text-decoration: none;
  white-space: nowrap;
}

.subnav__links a:hover {
  color: var(--text);
  text-decoration: none;
}

.subnav__actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.subnav__fav {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--text-2);
  font-size: 13px;
  cursor: pointer;
  white-space: nowrap;
}

.subnav__fav:hover {
  color: var(--text);
}

.subnav__fav--on {
  color: #ff6b6b;
}

/* ── 히어로 ────────────────────────────────────────────────────────── */
.dhero {
  position: relative;
  min-height: 760px;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
}

.dhero__art {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: min(100%, 700px);
  bottom: 0;
  height: 54%;
  z-index: 1;
}

.dhero__art :deep(.lart) {
  height: 100%;
  border-radius: 0;
}

.dhero__veil {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.34) 0%, rgba(0, 0, 0, 0) 42%);
}

.dhero__body {
  position: relative;
  z-index: 3;
  max-width: 720px;
  padding: 84px 22px 0;
  text-align: center;
  color: #fff;
}

.dhero__country {
  font-size: 14px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 14px;
}

.dhero__title {
  white-space: pre-line;
}

.dhero__sub {
  margin: 20px auto 0;
  max-width: 560px;
  font-size: 18px;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.9);
}

.dhero__now {
  margin-top: 30px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
  padding: 10px 20px;
  border-radius: var(--r-pill);
  background: rgba(0, 0, 0, 0.36);
  backdrop-filter: blur(12px);
}

.dhero__temp {
  font-size: 28px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.dhero__meta {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.85);
}

/* ── 본문 ──────────────────────────────────────────────────────────── */
.detail__h2 {
  margin-bottom: 10px;
}

.detail__h2-sub {
  max-width: 640px;
  margin-bottom: 34px;
}

.detail__metric {
  margin-top: 16px;
}

.detail__metric-unit {
  font-size: 28px;
  font-weight: 500;
  margin-left: 4px;
  letter-spacing: 0;
}

.detail__metric-note {
  margin-top: 18px;
}

.detail__skel {
  margin: 20px auto;
}

.detail__skel-bar + .detail__skel-bar {
  margin-top: 22px;
}

.detail__bars {
  max-width: 720px;
}

.detail__tabs :deep(.p-tabpanels) {
  background: transparent;
  padding: 24px 0 0;
}

.detail__tabs :deep(.p-tablist-tab-list) {
  border-bottom: 1px solid var(--hairline);
}

/* 랜드마크 갤러리 */
.detail__gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.lcard {
  margin: 0;
}

.lcard__cap {
  padding: 18px 4px 0;
}

.lcard__name {
  font-size: 19px;
  font-weight: 600;
  color: var(--text-on-dark);
}

.lcard__desc {
  margin-top: 6px;
  font-size: 14px;
  line-height: 1.5;
  color: var(--text-on-dark-2);
}

/* 예보 + 대기질 */
.detail__air {
  margin-top: 56px;
  padding-top: 40px;
  border-top: 1px solid var(--hairline);
}

.detail__air-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 26px;
}

/* 사양 */
.detail__crumb {
  padding: 0 0 20px;
  background: transparent;
  border: 0;
}

.detail__crumb-link,
.detail__crumb-text {
  font-size: 13px;
  color: var(--text-3);
  text-decoration: none;
}

.detail__crumb-link:hover {
  color: var(--text);
}

/* 다음 도시 */
.detail__next {
  margin-top: 24px;
}

.ncard {
  display: block;
  width: 100%;
  padding: 0 0 20px;
  border: 1px solid var(--hairline);
  border-radius: var(--r-tile);
  background: var(--bg-elev);
  text-align: center;
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.25s ease;
}

.ncard:hover {
  transform: translateY(-3px);
}

.ncard :deep(.lart) {
  border-radius: 0;
}

.ncard__name {
  display: block;
  margin-top: 18px;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.015em;
}

.ncard__line {
  display: block;
  margin-top: 4px;
  font-size: 13px;
  color: var(--text-3);
}

@media (max-width: 834px) {
  .detail__gallery {
    grid-template-columns: 1fr;
  }

  .subnav__links {
    display: none;
  }
}

@media (max-width: 640px) {
  .dhero {
    min-height: 600px;
  }

  .dhero__art {
    height: 42%;
  }
}
</style>
