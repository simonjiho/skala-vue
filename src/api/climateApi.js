/* climateApi.js — Open-Meteo 과거 기후 관측 통신 모듈
 * ---------------------------------------------------------------------------
 * 과제 ⑤ 요구사항 3번 "기타 외부 API를 추가하여 기능을 확장한다" 에 해당합니다.
 * OpenWeatherMap 무료 요금제로는 지금 날씨와 5일 예보까지만 받을 수 있어서,
 * 도시의 1년을 보여주려면 과거 기록을 주는 API 가 하나 더 필요했습니다.
 * Open-Meteo Archive API 는 키 없이 쓸 수 있고 일 단위 값을 그대로 줍니다.
 * 받은 일별 데이터는 여기서 월별로 묶어 화면에 넘깁니다.
 *
 * ⚠️ 여기서 받는 값은 ERA5 "재분석(reanalysis)" 격자값입니다. 관측소에서 잰
 *    실측치가 아닙니다. 전 세계 관측을 기상 모델에 넣고 다시 계산해 격자 단위로
 *    채워 넣은 것이라, 관측소가 없는 곳도 값이 나오는 대신 관측소 평년값과
 *    조금씩 어긋납니다. 실제로 여섯 도시를 공식 평년값과 대조해 봤더니
 *      · 연평균 기온 : 1℃ 안쪽으로 따라감 (3년 평균이라는 점도 일부 영향)
 *      · 강수량   : 1.0 ~ 2.1배까지 높게 나옴 (레이캬비크가 가장 큼)
 *    그래서 화면 앞쪽에 세운 지표는 전부 기온에서 나온 것입니다. 강수량은
 *    참고용으로만 둡니다.
 */
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_OPENMETEO_BASE

// 최근 3년치를 평균 내서 쓴다. 한 해만 쓰면 그해 이상기후에 휘둘린다.
// ⚠️ 기상학에서 말하는 정식 "평년값"은 30년 평균이다. 여기 값은 3년 평균이다.
const START_DATE = '2022-01-01'
const END_DATE = '2024-12-31'
const YEARS = 3

const climateClient = axios.create({
  baseURL: BASE_URL,
  timeout: 20000,
})

export const MONTH_LABELS = [
  '1월',
  '2월',
  '3월',
  '4월',
  '5월',
  '6월',
  '7월',
  '8월',
  '9월',
  '10월',
  '11월',
  '12월',
]

/** 숫자 배열의 평균 (빈 배열이면 0) */
function mean(numbers) {
  if (numbers.length === 0) return 0
  return numbers.reduce((sum, n) => sum + n, 0) / numbers.length
}

/** 소수 첫째 자리까지 */
function round1(value) {
  return Math.round(value * 10) / 10
}

/**
 * [API ④] 도시 하나의 최근 3년 일별 기록을 받아 월별 통계와 연간 지표로 묶는다.
 * @returns {{ monthly: object[], stats: object }}
 */
export async function fetchClimateNormals(city) {
  const response = await climateClient.get('/archive', {
    params: {
      latitude: city.lat,
      longitude: city.lon,
      start_date: START_DATE,
      end_date: END_DATE,
      daily: 'temperature_2m_max,temperature_2m_min,temperature_2m_mean,precipitation_sum',
      timezone: 'auto',
    },
  })

  const daily = response.data.daily

  // 1) 일별 기록을 월별로 나눈다
  const buckets = Array.from({ length: 12 }, () => ({ max: [], min: [], mean: [], rain: [] }))

  daily.time.forEach((isoDate, i) => {
    const monthIndex = Number(isoDate.slice(5, 7)) - 1
    const bucket = buckets[monthIndex]

    if (daily.temperature_2m_max[i] !== null) bucket.max.push(daily.temperature_2m_max[i])
    if (daily.temperature_2m_min[i] !== null) bucket.min.push(daily.temperature_2m_min[i])
    if (daily.temperature_2m_mean[i] !== null) bucket.mean.push(daily.temperature_2m_mean[i])
    if (daily.precipitation_sum[i] !== null) bucket.rain.push(daily.precipitation_sum[i])
  })

  const monthly = buckets.map((bucket, i) => ({
    month: i + 1,
    label: MONTH_LABELS[i],
    avgMax: round1(mean(bucket.max)),
    avgMin: round1(mean(bucket.min)),
    avgMean: round1(mean(bucket.mean)),
    // 3년 합계를 3으로 나눠 "한 해 그 달의 강수량"으로
    rain: Math.round(bucket.rain.reduce((sum, n) => sum + n, 0) / YEARS),
  }))

  // 2) 연간 지표 (벤치마크 카드에 쓰이는 숫자)
  const monthlyMeans = monthly.map((m) => m.avgMean)
  const warmest = monthly[monthlyMeans.indexOf(Math.max(...monthlyMeans))]
  const coldest = monthly[monthlyMeans.indexOf(Math.min(...monthlyMeans))]

  const allMax = daily.temperature_2m_max.filter((v) => v !== null)
  const allMin = daily.temperature_2m_min.filter((v) => v !== null)
  const allMean = daily.temperature_2m_mean.filter((v) => v !== null)
  const allRain = daily.precipitation_sum.filter((v) => v !== null)

  const stats = {
    // 이 사이트의 대표 지표. 연교차 = 최난월 평균 − 최한월 평균
    annualRange: round1(warmest.avgMean - coldest.avgMean),
    warmestMonth: warmest,
    coldestMonth: coldest,

    yearMean: round1(mean(allMean)),
    recordHigh: round1(Math.max(...allMax)),
    recordLow: round1(Math.min(...allMin)),

    // 하루 평균이 15~25도면 밖에 있기 좋은 날로 친다
    comfortDays: Math.round(allMean.filter((t) => t >= 15 && t <= 25).length / YEARS),
    // 한낮 최고 33도 이상이면 폭염일 (기상청 폭염주의보 기준)
    hotDays: Math.round(allMax.filter((t) => t >= 33).length / YEARS),
    // 최저 0도 이하면 결빙일
    frostDays: Math.round(allMin.filter((t) => t <= 0).length / YEARS),
    // 1mm 이상 내린 날
    rainDays: Math.round(allRain.filter((r) => r >= 1).length / YEARS),
    annualRain: Math.round(allRain.reduce((sum, n) => sum + n, 0) / YEARS),

    sampleFrom: START_DATE,
    sampleTo: END_DATE,
    sampleDays: daily.time.length,
  }

  return { monthly, stats }
}
