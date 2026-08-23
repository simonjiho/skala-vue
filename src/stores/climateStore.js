/* climateStore.js — 본인만의 추가 Store ③ (기후 통계 · 벤치마크)
 * ---------------------------------------------------------------------------
 * 도시 소개와 도시 비교 화면이 전부 이 스토어를 봅니다.
 * Open-Meteo 응답은 도시 하나에 3년치 일별 기록이라 무겁습니다. 상세 페이지에서
 * 한 번 받은 것을 비교 페이지가 다시 받지 않도록 도시별로 들고 있습니다.
 * 비교 페이지의 순위는 계산 결과라 getters(computed)로 두었습니다.
 */
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { fetchClimateNormals } from '@/api/climateApi'

export const useClimateStore = defineStore('climate', () => {
  // ── state ────────────────────────────────────────────────────────────
  const normals = ref({}) // { [cityId]: { monthly, stats } }
  const loadingIds = ref([])
  const errorMessage = ref('')

  // ── getters ──────────────────────────────────────────────────────────
  const isBusy = computed(() => loadingIds.value.length > 0)
  const loadedIds = computed(() => Object.keys(normals.value))

  /** 연교차가 큰 순서. 비교 페이지의 기본 정렬로 쓴다 */
  const rankedByRange = computed(() =>
    loadedIds.value
      .map((cityId) => ({ cityId, value: normals.value[cityId].stats.annualRange }))
      .sort((a, b) => b.value - a.value),
  )

  /** 불러온 도시들 중 지표 최댓값. 막대 그래프의 100% 기준선이 된다 */
  const maxima = computed(() => {
    const entries = loadedIds.value.map((cityId) => normals.value[cityId].stats)
    if (entries.length === 0) return null
    return {
      annualRange: Math.max(...entries.map((s) => s.annualRange)),
      comfortDays: Math.max(...entries.map((s) => s.comfortDays)),
      hotDays: Math.max(...entries.map((s) => s.hotDays), 1),
      frostDays: Math.max(...entries.map((s) => s.frostDays), 1),
      rainDays: Math.max(...entries.map((s) => s.rainDays)),
      annualRain: Math.max(...entries.map((s) => s.annualRain)),
    }
  })

  // ── actions ──────────────────────────────────────────────────────────
  function isLoading(cityId) {
    return loadingIds.value.includes(cityId)
  }

  function get(cityId) {
    return normals.value[cityId] ?? null
  }

  async function load(city, force = false) {
    if (!force && normals.value[city.id]) return normals.value[city.id]
    if (isLoading(city.id)) return null

    loadingIds.value = [...loadingIds.value, city.id]
    try {
      const data = await fetchClimateNormals(city)
      normals.value = { ...normals.value, [city.id]: data }
      errorMessage.value = ''
      return data
    } catch (error) {
      console.error('[climateStore] 기후 통계 실패:', city.id, error)
      errorMessage.value = '기후 관측 기록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'
      return null
    } finally {
      loadingIds.value = loadingIds.value.filter((id) => id !== city.id)
    }
  }

  /** 비교 페이지용 — 여러 도시를 순서대로 불러온다.
   *  일부러 한꺼번에 던지지 않고 하나씩 기다립니다. 6개를 동시에 쏘면
   *  Open-Meteo 쪽에서 잠깐 막히는 걸 개발 중에 봤습니다. */
  async function loadMany(cityList, force = false) {
    for (const city of cityList) {
      await load(city, force)
    }
  }

  return {
    normals,
    loadingIds,
    errorMessage,
    isBusy,
    loadedIds,
    rankedByRange,
    maxima,
    isLoading,
    get,
    load,
    loadMany,
  }
})
