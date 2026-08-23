<script setup>
/*  WeatherCompareView.vue — 과제 ③ 요구사항 6 "본인의 추가 view" ①
 *
 *  apple.com 의 "Mac 비교하기" 페이지 구조를 참고해, 여섯 도시를 같은 항목으로
 *  늘어놓고 보는 화면입니다. climateStore 가 통계를 캐시해 두기 때문에 상세
 *  페이지를 먼저 봤던 도시는 여기서 다시 부르지 않습니다.
 */
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'

import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Select from 'primevue/select'
import ProgressBar from 'primevue/progressbar'
import Message from 'primevue/message'

import CompareChart from '@/components/weather/CompareChart.vue'
import LandmarkArt from '@/components/weather/LandmarkArt.vue'
import MetricBar from '@/components/weather/MetricBar.vue'
import RevealSection from '@/components/site/RevealSection.vue'

import { cities } from '@/data/cityData'
import { useClimateStore } from '@/stores/climateStore'
import { useConfigStore } from '@/stores/configStore'
import { useFavoriteStore } from '@/stores/favoriteStore'

const route = useRoute()
const climateStore = useClimateStore()
const configStore = useConfigStore()
const favoriteStore = useFavoriteStore()

const focusId = ref('')

// 정렬 기준으로 쓸 지표 목록
const rankOptions = [
  { label: '연교차가 큰 순', key: 'annualRange', unit: '℃', delta: true, accentKey: true },
  { label: '쾌적일수가 많은 순', key: 'comfortDays', unit: '일', accent: '#34c759' },
  { label: '폭염일수가 많은 순', key: 'hotDays', unit: '일', accent: '#ff6b35' },
  { label: '결빙일수가 많은 순', key: 'frostDays', unit: '일', accent: '#5e5ce6' },
  { label: '강수일수가 많은 순', key: 'rainDays', unit: '일', accent: '#64d2ff' },
  { label: '연 강수량이 많은 순', key: 'annualRain', unit: 'mm', accent: '#32ade6' },
]
const rankKey = ref(rankOptions[0])

/** 통계까지 다 들어온 도시만 화면에 올린다 */
const loadedCities = computed(() =>
  cities
    .map((city) => ({ city, data: climateStore.get(city.id) }))
    .filter((row) => row.data !== null),
)

const chartSeries = computed(() =>
  loadedCities.value.map((row) => ({
    id: row.city.id,
    name: row.city.name,
    accent: row.city.accent,
    monthly: row.data.monthly,
  })),
)

const progress = computed(() => Math.round((loadedCities.value.length / cities.length) * 100))

/** 고른 지표 기준으로 줄 세운 목록 */
const ranked = computed(() => {
  const key = rankKey.value.key
  return [...loadedCities.value]
    .map((row) => ({ ...row, value: row.data.stats[key] }))
    .sort((a, b) => b.value - a.value)
})

const rankMax = computed(() => (ranked.value.length ? ranked.value[0].value : 1))

/** DataTable 에 넘길 행 데이터 */
const tableRows = computed(() =>
  loadedCities.value.map(({ city, data }) => ({
    id: city.id,
    name: city.name,
    country: city.country,
    climateType: city.climateType,
    annualRange: data.stats.annualRange,
    yearMean: data.stats.yearMean,
    comfortDays: data.stats.comfortDays,
    hotDays: data.stats.hotDays,
    frostDays: data.stats.frostDays,
    rainDays: data.stats.rainDays,
    annualRain: data.stats.annualRain,
  })),
)

function toggleFocus(cityId) {
  focusId.value = focusId.value === cityId ? '' : cityId
}

onMounted(() => {
  if (route.query.focus) {
    focusId.value = String(route.query.focus)
  }
  // 여섯 도시를 차례로 불러온다 (이미 받아둔 도시는 건너뜀)
  climateStore.loadMany(cities)
})
</script>

<template>
  <!-- 헤더 -->
  <section class="section section--tight">
    <div class="wrap--narrow t-center">
      <p class="t-eyebrow">비교하기</p>
      <h1 class="t-display">여섯 도시를<br />한 그래프 위에.</h1>
      <p class="t-lead cmp__lead">
        여섯 도시의 월 평균 기온을 한 그래프에 겹쳐 놓았습니다. 같은 값을 아래에서 지표별 순위와
        표로 다시 봅니다.
      </p>
    </div>
  </section>

  <!-- 여섯 도시 로딩 진행률 -->
  <section v-if="loadedCities.length < cities.length" class="section section--tight">
    <div class="wrap--narrow">
      <p class="t-small cmp__progress-label">
        기후 관측 기록을 불러오는 중입니다 · {{ loadedCities.length }} / {{ cities.length }}곳
      </p>
      <ProgressBar :value="progress" :show-value="false" style="height: 6px" />
      <Message v-if="climateStore.errorMessage" severity="warn" :closable="false" class="cmp__msg">
        {{ climateStore.errorMessage }}
      </Message>
    </div>
  </section>

  <!-- 도시 고르기 + 겹친 그래프 -->
  <section class="section">
    <div class="wrap">
      <div class="cmp__chips">
        <button
          v-for="{ city } in loadedCities"
          :key="city.id"
          type="button"
          class="cmp__chip"
          :class="{ 'cmp__chip--on': focusId === city.id }"
          :style="{ '--chip': city.accent }"
          @click="toggleFocus(city.id)"
        >
          <span class="cmp__chip-dot"></span>
          {{ city.name }}
        </button>
        <button
          v-if="focusId"
          type="button"
          class="cmp__chip cmp__chip--reset"
          @click="focusId = ''"
        >
          전체 보기
        </button>
      </div>

      <CompareChart
        v-if="chartSeries.length > 0"
        :series="chartSeries"
        :focus-id="focusId"
        height="440px"
      />

      <p class="t-caption cmp__caption">도시 이름을 누르면 그 줄만 진하게 남습니다.</p>
    </div>
  </section>

  <!-- 지표별 줄 세우기 -->
  <RevealSection>
    <section class="section section--alt">
      <div class="wrap">
        <div class="cmp__rank-head">
          <div>
            <h2 class="t-title">지표별 순위</h2>
            <p class="t-body">지표를 고르면 여섯 도시가 그 순서로 다시 섭니다.</p>
          </div>
          <Select
            v-model="rankKey"
            :options="rankOptions"
            option-label="label"
            class="cmp__select"
            aria-label="정렬 기준"
          />
        </div>

        <div class="cmp__rank">
          <div v-for="row in ranked" :key="row.city.id" class="cmp__rank-row">
            <RouterLink :to="`/city/${row.city.id}`" class="cmp__rank-name">
              {{ row.city.name }}
            </RouterLink>
            <MetricBar
              class="cmp__rank-bar"
              :label="rankKey.label.replace(/가 (큰|많은) 순$/, '')"
              :value="rankKey.delta ? configStore.convertDelta(row.value) : row.value"
              :max="rankKey.delta ? configStore.convertDelta(rankMax) : rankMax"
              :unit="rankKey.delta ? configStore.unitSymbol : rankKey.unit"
              :accent="rankKey.accentKey ? row.city.accent : rankKey.accent"
            />
          </div>
        </div>
      </div>
    </section>
  </RevealSection>

  <!-- 도시 카드 -->
  <RevealSection>
    <section class="section">
      <div class="wrap--wide">
        <h2 class="t-title cmp__h2">나란히 놓고 보기</h2>
        <div class="cmp__cards">
          <article
            v-for="{ city, data } in loadedCities"
            :key="city.id"
            class="cmp__card"
            :class="{ 'cmp__card--dim': focusId !== '' && focusId !== city.id }"
          >
            <LandmarkArt
              :art="city.landmarks[0].art"
              :from="city.hero.from"
              :via="city.hero.via"
              :to="city.hero.to"
              ratio="4 / 3"
              fit="contain"
            />
            <div class="cmp__card-body">
              <h3 class="cmp__card-name">{{ city.name }}</h3>
              <p class="t-caption">{{ city.climateType }}</p>
              <p class="cmp__card-metric" :style="{ color: city.accent }">
                {{ configStore.formatDelta(data.stats.annualRange) }}
              </p>
              <p class="t-caption">연교차</p>
              <dl class="cmp__card-list">
                <div>
                  <dt>연평균</dt>
                  <dd>{{ configStore.formatTemp(data.stats.yearMean) }}</dd>
                </div>
                <div>
                  <dt>쾌적일수</dt>
                  <dd>{{ data.stats.comfortDays }}일</dd>
                </div>
                <div>
                  <dt>폭염일수</dt>
                  <dd>{{ data.stats.hotDays }}일</dd>
                </div>
                <div>
                  <dt>결빙일수</dt>
                  <dd>{{ data.stats.frostDays }}일</dd>
                </div>
              </dl>
              <div class="cmp__card-cta">
                <RouterLink :to="`/city/${city.id}`" class="link-chevron">자세히 보기</RouterLink>
                <button
                  type="button"
                  class="cmp__card-fav"
                  :class="{ 'cmp__card-fav--on': favoriteStore.isFavorite(city.id) }"
                  :aria-label="`${city.name} 관심 등록`"
                  @click="favoriteStore.toggle(city.id)"
                >
                  <i
                    :class="favoriteStore.isFavorite(city.id) ? 'pi pi-heart-fill' : 'pi pi-heart'"
                  ></i>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  </RevealSection>

  <!-- 전체 사양 표 -->
  <RevealSection>
    <section class="section section--alt">
      <div class="wrap--wide">
        <h2 class="t-title cmp__h2">전체 사양</h2>
        <p class="t-body cmp__h2-sub">열 제목을 눌러 정렬할 수 있습니다.</p>

        <DataTable
          :value="tableRows"
          removable-sort
          data-key="id"
          class="cmp__table"
          responsive-layout="scroll"
        >
          <Column field="name" header="도시" sortable>
            <template #body="{ data }">
              <RouterLink :to="`/city/${data.id}`" class="cmp__table-link">{{
                data.name
              }}</RouterLink>
              <span class="cmp__table-sub">{{ data.country }}</span>
            </template>
          </Column>
          <Column field="climateType" header="기후 구분" />
          <Column field="annualRange" header="연교차" sortable>
            <template #body="{ data }">{{ configStore.formatDelta(data.annualRange) }}</template>
          </Column>
          <Column field="yearMean" header="연평균" sortable>
            <template #body="{ data }">{{ configStore.formatTemp(data.yearMean) }}</template>
          </Column>
          <Column field="comfortDays" header="쾌적일수" sortable>
            <template #body="{ data }">{{ data.comfortDays }}일</template>
          </Column>
          <Column field="hotDays" header="폭염일수" sortable>
            <template #body="{ data }">{{ data.hotDays }}일</template>
          </Column>
          <Column field="frostDays" header="결빙일수" sortable>
            <template #body="{ data }">{{ data.frostDays }}일</template>
          </Column>
          <Column field="annualRain" header="연 강수량" sortable>
            <template #body="{ data }">{{ data.annualRain.toLocaleString() }}mm</template>
          </Column>
        </DataTable>

        <p class="t-caption cmp__foot">
          출처 — Open-Meteo Historical Weather API (ERA5 재분석). 2022-01-01 ~ 2024-12-31 일별
          기록을 3년 평균한 값입니다. 연평균 기온은 공식 평년값과 1℃ 안쪽으로 맞지만, 강수량은 격자
          자료 특성상 높게 나오는 편이라 참고값으로 보시기 바랍니다.
        </p>
      </div>
    </section>
  </RevealSection>
</template>

<style scoped>
.cmp__lead {
  margin: 18px auto 0;
  max-width: 600px;
}

.cmp__progress-label {
  margin-bottom: 10px;
}

.cmp__msg {
  margin-top: 14px;
}

/* 도시 칩 */
.cmp__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 26px;
}

.cmp__chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 15px;
  border: 1px solid var(--hairline);
  border-radius: var(--r-pill);
  background: var(--bg-elev);
  color: var(--text-2);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.cmp__chip:hover {
  border-color: var(--hairline-strong);
  color: var(--text);
}

.cmp__chip--on {
  border-color: var(--chip);
  color: var(--text);
  font-weight: 600;
}

.cmp__chip-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--chip);
}

.cmp__chip--reset {
  color: var(--link);
}

.cmp__caption {
  margin-top: 14px;
  text-align: center;
}

/* 줄 세우기 */
.cmp__rank-head {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 30px;
}

.cmp__select {
  min-width: 210px;
}

.cmp__rank-row {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 18px;
  align-items: center;
  padding: 14px 0;
  border-top: 1px solid var(--hairline);
}

.cmp__rank-name {
  font-size: 17px;
  font-weight: 600;
  color: var(--text);
  text-decoration: none;
}

.cmp__rank-name:hover {
  color: var(--link);
  text-decoration: none;
}

.cmp__rank-bar :deep(.mbar__label) {
  font-size: 13px;
}

/* 나란히 카드 */
.cmp__h2 {
  margin-bottom: 8px;
}

.cmp__h2-sub {
  margin-bottom: 26px;
}

.cmp__cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: 28px;
}

.cmp__card {
  border: 1px solid var(--hairline);
  border-radius: var(--r-tile);
  overflow: hidden;
  background: var(--bg-elev);
  transition: opacity 0.3s ease;
}

.cmp__card--dim {
  opacity: 0.42;
}

.cmp__card :deep(.lart) {
  border-radius: 0;
}

.cmp__card-body {
  padding: 20px;
}

.cmp__card-name {
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.015em;
}

.cmp__card-metric {
  margin-top: 16px;
  font-size: 38px;
  font-weight: 600;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.cmp__card-list {
  margin: 18px 0 0;
  border-top: 1px solid var(--hairline);
}

.cmp__card-list > div {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid var(--hairline);
}

.cmp__card-list dt {
  font-size: 13px;
  color: var(--text-3);
}

.cmp__card-list dd {
  margin: 0;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}

.cmp__card-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
}

.cmp__card-fav {
  width: 30px;
  height: 30px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--text-3);
  cursor: pointer;
}

.cmp__card-fav--on {
  color: #ff6b6b;
}

/* 표 */
.cmp__table {
  font-size: 14px;
}

.cmp__table-link {
  font-weight: 600;
  color: var(--text);
  text-decoration: none;
}

.cmp__table-link:hover {
  color: var(--link);
}

.cmp__table-sub {
  display: block;
  font-size: 11px;
  color: var(--text-3);
}

.cmp__foot {
  margin-top: 16px;
}

@media (max-width: 980px) {
  .cmp__cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .cmp__cards {
    grid-template-columns: 1fr;
  }

  .cmp__rank-row {
    grid-template-columns: 1fr;
    gap: 6px;
  }
}
</style>
