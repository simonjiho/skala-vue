/* favoriteStore.js — 본인만의 추가 Store ① (관심 도시)
 * ---------------------------------------------------------------------------
 * 도시가 6개라 목록에서 매번 찾는 게 번거로웠습니다. 그런데 관심 도시는 글로벌
 * 내비와 홈, 상세, 비교 화면이 동시에 봐야 하는 값이라 props 로 내려보낼 수가
 * 없었습니다. Ch.7 §4 가 말한 상황이 이거였습니다.
 * localStorage 를 같이 쓴 건 authStore 사례연구(Ch.7 §8)와 같은 이유입니다.
 * 스토어에만 두면 새로고침 한 번에 다 날아갑니다.
 */
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { cities } from '@/data/cityData'

const STORAGE_KEY = 'skala-weather-favorites'

/** localStorage 값이 깨져 있어도 앱이 죽지 않도록 감싼다 */
function readStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export const useFavoriteStore = defineStore('favorite', () => {
  const favoriteIds = ref(readStorage())

  const count = computed(() => favoriteIds.value.length)
  const isEmpty = computed(() => favoriteIds.value.length === 0)
  /** 저장된 id 를 실제 도시 객체로. 등록한 순서를 그대로 쓴다 */
  const favoriteCities = computed(() =>
    favoriteIds.value.map((id) => cities.find((city) => city.id === id)).filter(Boolean),
  )

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds.value))
  }

  function isFavorite(cityId) {
    return favoriteIds.value.includes(cityId)
  }

  function toggle(cityId) {
    if (isFavorite(cityId)) {
      favoriteIds.value = favoriteIds.value.filter((id) => id !== cityId)
    } else {
      favoriteIds.value = [...favoriteIds.value, cityId]
    }
    persist()
    return isFavorite(cityId) // 화면에서 Toast 문구를 고를 때 씀
  }

  function clear() {
    favoriteIds.value = []
    persist()
  }

  return { favoriteIds, count, isEmpty, favoriteCities, isFavorite, toggle, clear }
})
