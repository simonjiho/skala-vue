/* configStore.js — 과제 ④ 필수 스토어 (환경 설정)
 * ---------------------------------------------------------------------------
 * Ch.7 Hands on 규격은 state 에 unit(초기값 celsius), getters 에 unitSymbol,
 * actions 에 toggleUnit 입니다.
 * 요구사항 4번 "configStore 에서 state, getter, action 을 추가한다" 로 여기에
 * theme 과 isDark, unitLabel, toggleTheme, setTheme, 온도 변환 함수들을
 * 얹었습니다. theme 은 localStorage 에 넣어 브라우저를 꺼도 유지됩니다.
 * 단위와 테마 둘 다 화면을 어떻게 볼지 정하는 값이라 스토어를 따로 만들지
 * 않았습니다.
 */
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

const THEME_KEY = 'skala-weather-theme'

export const useConfigStore = defineStore('config', () => {
  // ── state ────────────────────────────────────────────────────────────
  const unit = ref('celsius') // 'celsius' | 'fahrenheit'
  const theme = ref(localStorage.getItem(THEME_KEY) || 'light') // 'light' | 'dark'

  // ── getters ──────────────────────────────────────────────────────────
  const unitSymbol = computed(() => (unit.value === 'celsius' ? '℃' : '℉'))
  const unitLabel = computed(() => (unit.value === 'celsius' ? '섭씨' : '화씨'))
  const isDark = computed(() => theme.value === 'dark')

  // ── actions ──────────────────────────────────────────────────────────
  function toggleUnit() {
    unit.value = unit.value === 'celsius' ? 'fahrenheit' : 'celsius'
  }

  function setUnit(next) {
    if (next === 'celsius' || next === 'fahrenheit') {
      unit.value = next
    }
  }

  function setTheme(next) {
    theme.value = next === 'dark' ? 'dark' : 'light'
    // setTheme 이 끝나도 남아야 해서 localStorage 에 저장 (Ch.7 §8)
    localStorage.setItem(THEME_KEY, theme.value)
  }

  function toggleTheme() {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  /**
   * 섭씨 원본 숫자를 현재 단위의 숫자로.
   * 원본 데이터는 섭씨로 두고 보여줄 때만 바꾼다.
   */
  function convertTemp(celsius) {
    if (celsius === null || celsius === undefined || Number.isNaN(Number(celsius))) {
      return null
    }
    if (unit.value === 'fahrenheit') {
      return Math.round((Number(celsius) * 9) / 5 + 32)
    }
    return Math.round(Number(celsius))
  }

  /** 숫자 + 기호까지 붙인 표시용 문자열 (예: '31℃') */
  function formatTemp(celsius) {
    const value = convertTemp(celsius)
    return value === null ? '—' : `${value}${unitSymbol.value}`
  }

  /**
   * ⚠️ 온도 "차이"(연교차 등)는 변환 공식이 다릅니다.
   *    온도 값은 ℉ = ℃ × 9/5 + 32 인데, 차이는 ℉ = ℃ × 9/5 로 +32 를 붙이면 안 됩니다.
   *    (10℃ 차이는 18℉ 차이지, 50℉ 차이가 아니니까요)
   *    개발 중에 화씨로 바꿨더니 연교차가 82도로 나와서 알게 된 부분입니다.
   */
  function convertDelta(celsiusDelta) {
    if (celsiusDelta === null || celsiusDelta === undefined) return null
    const value = Number(celsiusDelta)
    if (Number.isNaN(value)) return null
    if (unit.value === 'fahrenheit') {
      return Math.round(((value * 9) / 5) * 10) / 10
    }
    return Math.round(value * 10) / 10
  }

  /** 차이 + 기호 (예: '28.4℃') */
  function formatDelta(celsiusDelta) {
    const value = convertDelta(celsiusDelta)
    return value === null ? '—' : `${value}${unitSymbol.value}`
  }

  return {
    unit,
    theme,
    unitSymbol,
    unitLabel,
    isDark,
    toggleUnit,
    setUnit,
    setTheme,
    toggleTheme,
    convertTemp,
    formatTemp,
    convertDelta,
    formatDelta,
  }
})
