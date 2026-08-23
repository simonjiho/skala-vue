<script setup>
/* ----------------------------------------------------------------------------
 *  ApiPeek.vue — API 응답 원본을 그대로 열어 보는 패널
 *  --------------------------------------------------------------------------
 *  Ch.8 §15 "먼저 Postman 으로 응답이 어떻게 생겼는지 확인하고 코딩한다" 를
 *  화면 안으로 가져온 것입니다. 가공된 화면만 보면 이 숫자가 어디서 왔는지
 *  안 보여서, 원본 JSON 을 눌러서 볼 수 있게 두었습니다.
 *  요청 상태를 다루는 부분은 강의의 AxiosWeather.vue 를 따랐습니다.
 * -------------------------------------------------------------------------- */
import { ref } from 'vue'
import axios from 'axios'
import Button from 'primevue/button'
import Message from 'primevue/message'

const endpoints = [
  {
    id: 'current',
    label: '현재 날씨',
    url: `${import.meta.env.VITE_OPENWEATHER_BASE}/weather`,
    params: {
      q: 'Seoul',
      units: 'metric',
      lang: 'kr',
      appid: import.meta.env.VITE_OPENWEATHER_KEY,
    },
  },
  {
    id: 'air',
    label: '대기 오염도',
    url: `${import.meta.env.VITE_OPENWEATHER_BASE}/air_pollution`,
    params: { lat: 37.5665, lon: 126.978, appid: import.meta.env.VITE_OPENWEATHER_KEY },
  },
  {
    id: 'archive',
    label: '과거 기록 (Open-Meteo)',
    url: `${import.meta.env.VITE_OPENMETEO_BASE}/archive`,
    params: {
      latitude: 37.5665,
      longitude: 126.978,
      start_date: '2024-08-01',
      end_date: '2024-08-05',
      daily: 'temperature_2m_max,temperature_2m_min',
      timezone: 'auto',
    },
  },
]

const raw = ref('')
const activeId = ref('')
const isLoading = ref(false)
const errorText = ref('')

const peek = async (endpoint) => {
  isLoading.value = true
  activeId.value = endpoint.id
  errorText.value = ''

  try {
    const response = await axios.get(endpoint.url, { params: endpoint.params })
    // 보기 좋게 두 칸 들여쓰기로 문자열화. 너무 길면 앞부분만.
    const text = JSON.stringify(response.data, null, 2)
    raw.value = text.length > 4000 ? `${text.slice(0, 4000)}\n\n… (이하 생략)` : text
  } catch (error) {
    console.error('[ApiPeek] 통신 실패:', error)
    errorText.value = `요청에 실패했습니다 (${error.response?.status ?? '네트워크 오류'}).`
    raw.value = ''
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="peek">
    <div class="peek__btns">
      <Button
        v-for="endpoint in endpoints"
        :key="endpoint.id"
        :label="endpoint.label"
        size="small"
        :severity="activeId === endpoint.id ? 'primary' : 'secondary'"
        :outlined="activeId !== endpoint.id"
        :loading="isLoading && activeId === endpoint.id"
        @click="peek(endpoint)"
      />
    </div>

    <Message v-if="errorText" severity="warn" :closable="false" class="peek__msg">
      {{ errorText }}
    </Message>

    <pre v-if="raw" class="peek__raw">{{ raw }}</pre>
    <p v-else-if="!errorText" class="t-small peek__hint">
      버튼을 누르면 서버가 실제로 돌려준 JSON 을 그대로 보여줍니다.
    </p>
  </div>
</template>

<style scoped>
.peek__btns {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.peek__msg {
  margin-top: 12px;
}

.peek__raw {
  margin: 14px 0 0;
  padding: 16px;
  max-height: 320px;
  overflow: auto;
  border-radius: 12px;
  background: var(--bg-alt);
  border: 1px solid var(--hairline);
  font-family: 'SF Mono', ui-monospace, Menlo, Consolas, monospace;
  font-size: 12px;
  line-height: 1.55;
  color: var(--text-2);
  white-space: pre;
}

.peek__hint {
  margin-top: 12px;
}
</style>
