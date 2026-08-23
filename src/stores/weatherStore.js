/* weatherStore.js — 본인만의 추가 Store ② (OpenWeatherMap 실시간 데이터)
 * ---------------------------------------------------------------------------
 * 홈에서 6개 도시를 부르고, 상세로 들어가면 같은 도시를 또 부릅니다. 뒤로 갔다
 * 다시 들어와도 마찬가지라 무료 요금제 호출 한도가 금방 찼습니다. 그래서 한 번
 * 받아온 도시는 스토어에 남겨두고 다시 부르지 않게 했습니다.
 * 여기가 Ch.7 §5 의 actions 두 번째 역할(서버 비동기 API 통신)에 해당합니다.
 */
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios'
import { fetchCurrentWeather, fetchForecast, fetchAirPollution, hasApiKey } from '@/api/weatherApi'

export const useWeatherStore = defineStore('weather', () => {
  const current = ref({}) // { [cityId]: 현재 날씨 }
  const forecast = ref({}) // { [cityId]: 5일 예보 배열 }
  const air = ref({}) // { [cityId]: 대기질 }
  const loadingIds = ref([]) // 지금 통신 중인 도시 id 들
  const errorMessage = ref('')
  const updatedAt = ref(null)

  const isBusy = computed(() => loadingIds.value.length > 0)
  const loadedCount = computed(() => Object.keys(current.value).length)
  const hasError = computed(() => errorMessage.value !== '')
  /** 키가 안 채워져 있으면 화면이 미리 안내할 수 있게 알려준다 */
  const keyReady = computed(() => hasApiKey())

  function markLoading(cityId, on) {
    if (on) {
      if (!loadingIds.value.includes(cityId)) loadingIds.value = [...loadingIds.value, cityId]
    } else {
      loadingIds.value = loadingIds.value.filter((id) => id !== cityId)
    }
  }

  function isLoading(cityId) {
    return loadingIds.value.includes(cityId)
  }

  function clearError() {
    errorMessage.value = ''
  }

  /** 홈 화면용 — 도시 하나의 "현재 날씨"만 (예보·대기질은 안 부름) */
  async function loadCurrent(city, force = false) {
    if (!force && current.value[city.id]) return current.value[city.id]
    if (!keyReady.value) {
      errorMessage.value = 'OpenWeatherMap API 키가 설정되지 않았습니다. (.env.local 확인)'
      return null
    }

    markLoading(city.id, true)
    try {
      const data = await fetchCurrentWeather(city)
      current.value = { ...current.value, [city.id]: data }
      updatedAt.value = Date.now()
      return data
    } catch (error) {
      console.error('[weatherStore] 현재 날씨 실패:', city.id, error)
      errorMessage.value = error.friendlyMessage ?? '날씨를 불러오지 못했습니다.'
      return null
    } finally {
      markLoading(city.id, false)
    }
  }

  /**
   * 홈 대시보드용 — 여러 도시를 한 번에.
   * Ch.8 §18 표에 나온 axios.all / axios.spread 를 그대로 써봤습니다.
   * (하나가 실패해도 나머지는 살리려고 각 호출을 개별 catch 로 감쌌습니다)
   */
  async function loadAllCurrent(cityList, force = false) {
    if (!keyReady.value) {
      errorMessage.value = 'OpenWeatherMap API 키가 설정되지 않았습니다. (.env.local 확인)'
      return
    }

    const targets = force ? cityList : cityList.filter((city) => !current.value[city.id])
    if (targets.length === 0) return

    targets.forEach((city) => markLoading(city.id, true))

    try {
      const results = await axios.all(
        targets.map((city) =>
          fetchCurrentWeather(city).catch((error) => {
            console.error('[weatherStore] 일부 도시 실패:', city.id, error)
            return null
          }),
        ),
      )

      // axios.spread 가 돌려주는 건 배열을 인자로 펼쳐 주는 함수라, 결과 배열을
      // 통째로 넘겨야 한다. (...results 로 펼쳐서 넘기면 첫 원소만 감)
      axios.spread((...loaded) => {
        const next = { ...current.value }
        loaded.forEach((data) => {
          if (data) next[data.cityId] = data
        })
        current.value = next
      })(results)

      updatedAt.value = Date.now()
      if (results.every((data) => data === null)) {
        errorMessage.value = '날씨 데이터를 한 건도 불러오지 못했습니다.'
      } else {
        errorMessage.value = ''
      }
    } finally {
      targets.forEach((city) => markLoading(city.id, false))
    }
  }

  /** 상세 화면용 — 현재 · 예보 · 대기질 세 가지를 함께 */
  async function loadDetail(city, force = false) {
    const cached = current.value[city.id] && forecast.value[city.id] && air.value[city.id]
    if (!force && cached) return
    if (!keyReady.value) {
      errorMessage.value = 'OpenWeatherMap API 키가 설정되지 않았습니다. (.env.local 확인)'
      return
    }

    markLoading(city.id, true)
    try {
      const [nowData, forecastData, airData] = await axios.all([
        fetchCurrentWeather(city).catch(() => null),
        fetchForecast(city).catch(() => null),
        fetchAirPollution(city).catch(() => null),
      ])

      if (nowData) current.value = { ...current.value, [city.id]: nowData }
      if (forecastData) forecast.value = { ...forecast.value, [city.id]: forecastData }
      if (airData) air.value = { ...air.value, [city.id]: airData }

      updatedAt.value = Date.now()
      errorMessage.value = nowData ? '' : '실시간 날씨를 불러오지 못했습니다.'
    } finally {
      markLoading(city.id, false)
    }
  }

  return {
    current,
    forecast,
    air,
    loadingIds,
    errorMessage,
    updatedAt,
    isBusy,
    loadedCount,
    hasError,
    keyReady,
    isLoading,
    clearError,
    loadCurrent,
    loadAllCurrent,
    loadDetail,
  }
})
