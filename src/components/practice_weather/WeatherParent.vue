<script setup>
import { ref } from 'vue'
import { computed, watch, watchEffect } from 'vue'
import BaseDashboardCard from './BaseDashboardCard.vue'
import WeatherCard from './WeatherCard.vue'
import SearchBar from './SearchBar.vue'

const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },

  { id: 'city_02', name: '수원', temp: 24, status: '비' },

  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
])

const filteredWeatherList = computed(() => {
  return weatherList.value.filter((item) => item.name.includes(searchQuery.value))
})

const searchQuery = ref('')

const selectedCityInfo = ref(null)
const defaultStatusMessage = '카드를 클릭하거나 검색해보세요.'
const statusMessage = ref(defaultStatusMessage)

const handleSearch = (newValue) => {
  searchQuery.value = newValue
  console.log(`✅ handleSearch: ${newValue}`)
  //   filteredWeatherList.value = weatherList.value.filter((item) => item.name.includes(newValue))
}
const handleClickDetail = (newValue) => {
  selectedCityInfo.value = newValue
  console.log('✅ 상세보기 클릭')
  window.alert(`${newValue.name}의 현재 날씨는 [${newValue.status}] 상태입니다.`)
  selectedCityInfo.value = null
  console.log('✅ 상세보기 닫힘')
}

const onTapped = (cityName) => {
  console.log('✅ 카드 클릭')
  statusMessage.value = `${cityName}이 선택되었습니다.`
}

watchEffect(() => {
  if (filteredWeatherList.value.length > 0) {
    statusMessage.value = `${searchQuery.value}에 대한 날씨 정보를 검색했습니다.`
    console.log(
      `[watchEffect 자동 호출] 현재 검색어 '${searchQuery.value}'에 매칭되는 API 데이터를 ${filteredWeatherList.value.length}건 찾았습니다.`,
    )
  } else {
    statusMessage.value = defaultStatusMessage
  }
})

watch(
  selectedCityInfo,
  (newValue) => {
    if (newValue) {
      console.log(`선택된 도시: ${newValue.name} / 상태: ${newValue.status}`)
    }
  },
  { deep: true, flush: 'sync' }, // flush: 'sync' 옵션을 사용하면 watch 콜백이 DOM 업데이트 전에 동기적으로 실행 -> 선택된 도시 정보가 변경될 때 즉시 콘솔에 출력
)
</script>

<template>
  <h3>과제 3: 날씨 (컴포넌트)</h3>

  <BaseDashboardCard>
    <template v-slot:header> 🔍 도시검색 (한글 즉시 동기화) </template>
    <SearchBar :query="searchQuery" @update-query="handleSearch" />
  </BaseDashboardCard>
  <BaseDashboardCard>
    <template v-slot:header> 🌈 지역별 날씨 현황 </template>

    <ul class="weather-list">
      <li
        v-for="item in filteredWeatherList"
        :key="item.id"
        class="weather-card"
        @click="onTapped(item.name)"
      >
        <WeatherCard :item="item" @click-detail="handleClickDetail" />
      </li>
    </ul>
  </BaseDashboardCard>

  <p class="status-bar">{{ statusMessage }}</p>
</template>

<style scoped>
.weather-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.weather-card {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #fff;
}
</style>
