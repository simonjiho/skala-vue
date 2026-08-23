/* weatherApi.js — OpenWeatherMap 통신 모듈
 * ---------------------------------------------------------------------------
 * Ch.8 §18 "실무 팁: API 호출 코드는 별도의 api/ 폴더에 모아 따로 관리한다" 를
 * 따라 통신 코드를 화면에서 분리했습니다. 현재 날씨와 예보, 대기질을 여기서
 * 부르고 화면이 바로 쓸 수 있는 모양으로 정리해 넘깁니다.
 */
import axios from 'axios'

const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY
const BASE_URL = import.meta.env.VITE_OPENWEATHER_BASE

const weatherClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
})

// [요청 인터셉터] 키·단위·언어는 모든 호출에 똑같이 붙으므로 여기서 한 번에 넣는다.
weatherClient.interceptors.request.use((config) => {
  config.params = {
    appid: API_KEY,
    units: 'metric', // 섭씨로 받는다 (화씨 변환은 configStore 가 담당)
    lang: 'kr',
    ...config.params,
  }
  return config
})

// [응답 인터셉터] 에러 메시지를 한 곳에서 통일. 화면은 error.friendlyMessage 만 보면 된다.
weatherClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    let friendly = '날씨 서버와 통신하지 못했습니다. 네트워크 상태를 확인해 주세요.'

    if (status === 401) {
      friendly = 'API 키가 거부되었습니다. .env.local 의 VITE_OPENWEATHER_KEY 를 확인해 주세요.'
    } else if (status === 404) {
      friendly = '요청한 도시를 찾지 못했습니다.'
    } else if (status === 429) {
      friendly = '무료 요금제의 호출 한도를 넘었습니다. 잠시 후 다시 시도해 주세요.'
    } else if (status >= 500) {
      friendly = '날씨 서버에 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.'
    }

    error.friendlyMessage = friendly
    return Promise.reject(error)
  },
)

/** .env 에 키가 실제로 채워져 있는지 (양식 문구 그대로면 false) */
export function hasApiKey() {
  return Boolean(API_KEY) && !API_KEY.includes('여기에')
}

/** [API ①] 현재 날씨 — /weather */
export async function fetchCurrentWeather(city) {
  const response = await weatherClient.get('/weather', { params: { q: city.query } })
  const raw = response.data

  // 화면이 쓰기 좋은 모양으로 한 번 정리해서 넘긴다.
  return {
    cityId: city.id,
    name: city.name,
    temp: raw.main.temp,
    feelsLike: raw.main.feels_like,
    tempMin: raw.main.temp_min,
    tempMax: raw.main.temp_max,
    humidity: raw.main.humidity,
    pressure: raw.main.pressure,
    wind: raw.wind.speed,
    clouds: raw.clouds.all,
    visibility: raw.visibility,
    status: raw.weather[0].description,
    icon: raw.weather[0].icon,
    sunrise: raw.sys.sunrise,
    sunset: raw.sys.sunset,
    observedAt: raw.dt,
  }
}

/** [API ②] 5일 / 3시간 예보 — /forecast */
export async function fetchForecast(city) {
  const response = await weatherClient.get('/forecast', { params: { q: city.query } })

  // 3시간 간격 40건을 그대로 쓰면 화면이 복잡해서, 날짜별로 묶어 하루 한 줄로 만든다.
  const byDate = {}
  response.data.list.forEach((slot) => {
    const date = slot.dt_txt.slice(0, 10) // 'YYYY-MM-DD'
    if (!byDate[date]) {
      byDate[date] = { date, temps: [], slots: [] }
    }
    byDate[date].temps.push(slot.main.temp)
    byDate[date].slots.push({
      time: slot.dt_txt.slice(11, 16),
      temp: slot.main.temp,
      status: slot.weather[0].description,
      icon: slot.weather[0].icon,
      pop: Math.round((slot.pop ?? 0) * 100), // 강수 확률(%)
      humidity: slot.main.humidity,
      wind: slot.wind.speed,
    })
  })

  return Object.values(byDate).map((day) => {
    // 정오에 가장 가까운 슬롯을 그날의 "대표" 날씨로 삼는다.
    const noon = day.slots.reduce((best, slot) =>
      Math.abs(Number(slot.time.slice(0, 2)) - 12) < Math.abs(Number(best.time.slice(0, 2)) - 12)
        ? slot
        : best,
    )
    return {
      date: day.date,
      min: Math.min(...day.temps),
      max: Math.max(...day.temps),
      status: noon.status,
      icon: noon.icon,
      pop: Math.max(...day.slots.map((slot) => slot.pop)),
      slots: day.slots,
    }
  })
}

/** [API ③] 대기 오염도 — /air_pollution */
export async function fetchAirPollution(city) {
  const response = await weatherClient.get('/air_pollution', {
    params: { lat: city.lat, lon: city.lon },
  })
  const raw = response.data.list[0]

  return {
    aqi: raw.main.aqi, // 1(좋음) ~ 5(매우 나쁨)
    pm25: raw.components.pm2_5,
    pm10: raw.components.pm10,
    o3: raw.components.o3,
    no2: raw.components.no2,
    so2: raw.components.so2,
    co: raw.components.co,
  }
}

/** AQI 숫자(1~5)를 한글 등급으로 */
export const AQI_LABELS = ['—', '좋음', '보통', '나쁨', '매우 나쁨', '위험']
