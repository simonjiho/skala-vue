<script setup>
/*  WeatherHomeView.vue — 과제 ③ 요구사항 3번 "WeatherParent 를 대체"
 *
 *  WeatherParent 에서 가져온 뼈대는 searchQuery + filteredList, statusMessage + watchEffect,
 *  그리고 자식이 올린 이벤트를 부모가 받아 처리하는 부분입니다.
 *  요구사항 3번이 고치라고 한 곳은 상세보기 한 줄이라, window.alert() 를 router.push 로 바꿨습니다.
 *  검색어는 쿼리 스트링(?search=)에 실어 둬서 검색한 상태 그대로 주소를 복사해 줄 수 있게 했습니다.
 *  교수님이 동적 경로보다 쿼리 스트링을 선호한다고 하신 게 Ch.6 §35 입니다.
 */
import { ref, computed, watch, watchEffect, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import InputText from 'primevue/inputtext'
import Message from 'primevue/message'

import CityTile from '@/components/weather/CityTile.vue'
import LandmarkArt from '@/components/weather/LandmarkArt.vue'
import RevealSection from '@/components/site/RevealSection.vue'
import { cities } from '@/data/cityData'
import { useWeatherStore } from '@/stores/weatherStore'
import { useFavoriteStore } from '@/stores/favoriteStore'
import { useConfigStore } from '@/stores/configStore'

const router = useRouter()
const route = useRoute()
const weatherStore = useWeatherStore()
const favoriteStore = useFavoriteStore()
const configStore = useConfigStore()

const searchQuery = ref('')
const statusMessage = ref('도시를 검색하거나, 아래에서 골라 보세요.')

// 검색은 WeatherParent 의 filteredWeatherList 와 같은 방식
const filteredCities = computed(() => {
  const keyword = searchQuery.value.trim()
  if (keyword === '') return cities
  return cities.filter(
    (city) =>
      city.name.includes(keyword) ||
      city.nameEn.toLowerCase().includes(keyword.toLowerCase()) ||
      city.country.includes(keyword),
  )
})

// 첫 번째 도시는 apple.com 첫 화면처럼 한 줄을 다 쓰는 큰 타일로
const featuredCity = computed(() => filteredCities.value[0] ?? null)
const restCities = computed(() => filteredCities.value.slice(1))

// 검색 결과가 바뀔 때마다 안내 문구를 다시 쓴다
watchEffect(() => {
  const keyword = searchQuery.value.trim()
  if (keyword === '') {
    statusMessage.value = '도시를 검색하거나, 아래에서 골라 보세요.'
  } else if (filteredCities.value.length > 0) {
    statusMessage.value = `'${keyword}' 로 ${filteredCities.value.length}개 도시를 찾았습니다.`
  } else {
    statusMessage.value = `'${keyword}' 와 맞는 도시가 없습니다. 도시 이름이나 나라 이름으로 검색해 보세요.`
  }
})

// 검색어가 바뀌면 주소의 ?search= 도 같이 바꾼다
watch(searchQuery, (keyword) => {
  router.replace({ path: '/', query: keyword ? { search: keyword } : {} })
})

const goDetail = (city) => {
  console.log(`[Home] 상세 이동: ${city.id}`)
  // CityTile 안쪽이 링크가 아니라 버튼이라 Programmatic Navigation 으로 넘긴다
  router.push(`/city/${city.id}`)
}

const goCompare = (city) => {
  router.push({ path: '/compare', query: { focus: city.id } })
}

onMounted(() => {
  // 주소에 ?search= 가 붙어 있으면 그 상태로 복원하고 시작한다
  if (route.query.search) {
    searchQuery.value = String(route.query.search)
  }
  // 6개 도시의 현재 날씨를 한 번에 (weatherStore 가 캐시하므로 재방문 시엔 안 부름)
  weatherStore.loadAllCurrent(cities)
})
</script>

<template>
  <!-- 히어로 -->
  <section class="hero">
    <div class="wrap t-center">
      <p class="t-eyebrow hero__eyebrow">Skala Weather</p>
      <h1 class="t-hero">여섯 도시가<br />1년을 지나는 방법.</h1>
      <p class="t-lead hero__lead">
        2022년부터 2024년까지 일별 관측 기록 3년치입니다.<br />
        도시마다 기온이 한 해 동안 어디까지 오르내리는지 정리했습니다.
      </p>
      <div class="cta-row cta-row--center hero__cta">
        <RouterLink to="/city/seoul" class="link-chevron">서울부터 보기</RouterLink>
        <RouterLink to="/compare" class="link-chevron">여섯 도시 비교하기</RouterLink>
      </div>
    </div>

    <!-- 도시 라인업 띠. 마우스를 올리면 그 도시 칸이 넓어진다 -->
    <ul class="lineup">
      <li v-for="city in cities" :key="city.id" class="lineup__item">
        <RouterLink :to="`/city/${city.id}`" class="lineup__link">
          <LandmarkArt
            :art="city.landmarks[0].art"
            :from="city.hero.from"
            :via="city.hero.via"
            :to="city.hero.to"
            ratio="auto"
          />
          <span class="lineup__name">{{ city.name }}</span>
          <span v-if="weatherStore.current[city.id]" class="lineup__temp">
            {{ configStore.formatTemp(weatherStore.current[city.id].temp) }}
          </span>
        </RouterLink>
      </li>
    </ul>
  </section>

  <!-- 검색 -->
  <section class="section section--tight section--alt">
    <div class="wrap--narrow t-center">
      <h2 class="t-title">어느 도시가 궁금하세요?</h2>

      <!-- IconField 가 입력창 양쪽에 아이콘 자리를 내주니까 돋보기와 지우기를 거기에 넣었다 -->
      <IconField class="home__search">
        <InputIcon class="pi pi-search" />
        <InputText
          v-model="searchQuery"
          placeholder="도시 · 나라 이름으로 검색 (예: 파리, Sydney, 프랑스)"
          fluid
          aria-label="도시 검색"
        />
        <InputIcon
          v-if="searchQuery"
          class="pi pi-times home__search-clear"
          role="button"
          aria-label="검색어 지우기"
          @click="searchQuery = ''"
        />
      </IconField>

      <p class="t-small home__status">{{ statusMessage }}</p>
    </div>
  </section>

  <!-- 도시 타일 -->
  <section class="section">
    <div class="wrap--wide">
      <Message v-if="weatherStore.hasError" severity="warn" :closable="false" class="home__alert">
        {{ weatherStore.errorMessage }}
        기후 그래프는 실시간 날씨와 별도의 API 라서 그대로 볼 수 있습니다.
      </Message>

      <div v-if="featuredCity" class="home__grid">
        <RevealSection>
          <CityTile
            :city="featuredCity"
            :weather="weatherStore.current[featuredCity.id]"
            :loading="weatherStore.isLoading(featuredCity.id)"
            size="wide"
            @detail="goDetail"
            @compare="goCompare"
          />
        </RevealSection>

        <div class="grid-2 home__grid-rest">
          <RevealSection v-for="(city, index) in restCities" :key="city.id" :delay="index * 60">
            <CityTile
              :city="city"
              :weather="weatherStore.current[city.id]"
              :loading="weatherStore.isLoading(city.id)"
              @detail="goDetail"
              @compare="goCompare"
            />
          </RevealSection>
        </div>
      </div>

      <p v-else class="t-center t-body home__empty">
        검색 결과가 없습니다. 위 검색창을 비우면 여섯 도시가 다시 나타납니다.
      </p>
    </div>
  </section>

  <!-- 연교차 설명 (다크 섹션) -->
  <RevealSection>
    <section class="section section--dark">
      <div class="wrap--narrow t-center">
        <p class="t-eyebrow">기준이 되는 숫자</p>
        <h2 class="t-display t-on-dark">연교차.</h2>
        <p class="t-lead t-on-dark-2 home__dark-lead">
          가장 더운 달의 평균 기온에서<br />
          가장 추운 달의 평균 기온을 뺀 값입니다.
        </p>

        <div class="grid-3 home__dark-grid">
          <div>
            <p class="t-metric t-on-dark">28.7<span class="home__unit">℃</span></p>
            <p class="t-small">서울 — 여섯 도시 중 가장 넓은 폭</p>
          </div>
          <div>
            <p class="t-metric t-on-dark">10.5<span class="home__unit">℃</span></p>
            <p class="t-small">시드니. 가장 좁은 폭이고 봉우리와 골은 반대편</p>
          </div>
          <div>
            <p class="t-metric t-on-dark">12.9<span class="home__unit">℃</span></p>
            <p class="t-small">레이캬비크, 위도는 가장 높은데 서울의 절반 이하</p>
          </div>
        </div>

        <div class="cta-row cta-row--center home__dark-cta">
          <RouterLink to="/compare" class="link-chevron">여섯 도시 그래프 겹쳐 보기</RouterLink>
        </div>
      </div>
    </section>
  </RevealSection>

  <!-- 관심 도시 -->
  <RevealSection>
    <section class="section section--alt">
      <div class="wrap">
        <h2 class="t-title">관심 도시</h2>
        <p class="t-body home__fav-lead">
          타일 오른쪽 위의 하트를 누르면 여기에 쌓입니다. 브라우저를 껐다 켜도 남습니다.
        </p>

        <div v-if="!favoriteStore.isEmpty" class="home__fav-list">
          <RouterLink
            v-for="city in favoriteStore.favoriteCities"
            :key="city.id"
            :to="`/city/${city.id}`"
            class="home__fav-chip"
          >
            <i class="pi pi-heart-fill"></i>
            {{ city.name }}
            <span v-if="weatherStore.current[city.id]">
              {{ configStore.formatTemp(weatherStore.current[city.id].temp) }}
            </span>
          </RouterLink>
        </div>

        <p v-else class="t-small">아직 등록한 도시가 없습니다.</p>
      </div>
    </section>
  </RevealSection>
</template>

<style scoped>
.hero {
  padding: 76px 22px 0;
}

.hero__eyebrow {
  margin-bottom: 12px;
}

.hero__lead {
  margin: 20px auto 0;
  max-width: 620px;
}

.hero__cta {
  margin-top: 22px;
}

/* 도시 라인업 띠 */
.lineup {
  display: flex;
  gap: 6px;
  list-style: none;
  margin: 56px auto 0;
  padding: 0;
  max-width: var(--w-wide);
  height: 210px;
}

.lineup__item {
  flex: 1 1 0;
  transition: flex-grow 0.55s cubic-bezier(0.28, 0.11, 0.32, 1);
  border-radius: 16px;
  overflow: hidden;
}

.lineup__item:hover {
  flex-grow: 2.1;
}

.lineup__link {
  position: relative;
  display: block;
  height: 100%;
  color: #fff;
  text-decoration: none;
}

.lineup__link :deep(.lart) {
  height: 100%;
  border-radius: 0;
}

.lineup__name {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 34px;
  text-align: center;
  font-size: 15px;
  font-weight: 600;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.5);
}

.lineup__temp {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 14px;
  text-align: center;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.82);
  font-variant-numeric: tabular-nums;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.5);
}

/* 검색 */
.home__search {
  display: block;
  margin: 26px auto 0;
  max-width: 520px;
}

.home__search-clear {
  cursor: pointer;
  pointer-events: auto;
}

.home__status {
  margin-top: 12px;
  min-height: 20px;
}

/* 타일 그리드 */
.home__alert {
  margin-bottom: 22px;
}

.home__grid > * + * {
  margin-top: 14px;
}

.home__grid-rest {
  margin-top: 14px;
}

.home__empty {
  padding: 60px 0;
}

/* 다크 섹션 */
.home__dark-lead {
  margin: 18px auto 0;
  max-width: 620px;
}

.home__dark-grid {
  margin-top: 54px;
  text-align: center;
}

.home__unit {
  font-size: 17px;
  font-weight: 400;
  color: var(--text-on-dark-2);
  margin-left: 4px;
  letter-spacing: 0;
}

.home__dark-cta {
  margin-top: 44px;
}

/* 관심 도시 */
.home__fav-lead {
  margin-top: 8px;
}

.home__fav-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
}

.home__fav-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 16px;
  border-radius: var(--r-pill);
  background: var(--bg-elev);
  border: 1px solid var(--hairline);
  color: var(--text);
  font-size: 15px;
  text-decoration: none;
}

.home__fav-chip:hover {
  border-color: var(--hairline-strong);
  text-decoration: none;
}

.home__fav-chip i {
  font-size: 12px;
  color: #ff6b6b;
}

@media (max-width: 834px) {
  .lineup {
    height: 150px;
  }
}

@media (max-width: 640px) {
  .hero {
    padding-top: 52px;
  }

  .lineup {
    height: 120px;
    gap: 4px;
  }

  .lineup__name {
    font-size: 12px;
    bottom: 26px;
  }

  .lineup__temp {
    font-size: 11px;
  }
}
</style>
