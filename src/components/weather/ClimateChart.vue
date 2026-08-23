<script setup>
/* ----------------------------------------------------------------------------
 *  ClimateChart.vue — 월별 기후 그래프
 *  --------------------------------------------------------------------------
 *  PrimeVue Chart(내부적으로 Chart.js)를 쓴 자리입니다. 축 눈금 계산과
 *  마우스를 올렸을 때의 값 표시가 이미 들어 있어서 직접 만들지 않았습니다.
 *
 *  mode 는 'band'(월 평균 최저~최고 막대에 월 평균 기온 선을 겹침)와
 *  'rain'(월 강수량 막대) 둘입니다.
 *
 *  막대 값은 configStore 의 단위 설정을 따릅니다. 화씨로 바꾸면 그래프도 같이
 *  화씨로 다시 그려집니다. (과제 ④ 요구사항 3 을 그래프까지 확장)
 * -------------------------------------------------------------------------- */
import { computed } from 'vue'
import Chart from 'primevue/chart'
import { useConfigStore } from '@/stores/configStore'

const props = defineProps({
  monthly: { type: Array, required: true },
  accent: { type: String, default: '#0071e3' },
  mode: { type: String, default: 'band' }, // 'band' | 'rain'
  height: { type: String, default: '320px' },
})

const configStore = useConfigStore()

const labels = computed(() => props.monthly.map((m) => m.label))

const ink = computed(() => (configStore.isDark ? '#a1a1a6' : '#6e6e73'))
const gridColor = computed(() =>
  configStore.isDark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.08)',
)

const chartData = computed(() => {
  if (props.mode === 'rain') {
    return {
      labels: labels.value,
      datasets: [
        {
          type: 'bar',
          label: '월 강수량',
          data: props.monthly.map((m) => m.rain),
          backgroundColor: 'rgba(100, 210, 255, 0.85)',
          borderRadius: 8,
          borderSkipped: false,
          barPercentage: 0.62,
          categoryPercentage: 0.8,
        },
      ],
    }
  }

  return {
    labels: labels.value,
    datasets: [
      {
        type: 'bar',
        label: '평균 최저 ~ 평균 최고',
        // [최저, 최고] 두 값을 주면 Chart.js 가 공중에 뜬 막대로 그려 준다
        data: props.monthly.map((m) => [
          configStore.convertTemp(m.avgMin),
          configStore.convertTemp(m.avgMax),
        ]),
        backgroundColor: props.accent,
        borderRadius: 20,
        borderSkipped: false,
        barPercentage: 0.42,
        categoryPercentage: 0.85,
        order: 2,
      },
      {
        type: 'line',
        label: '월 평균 기온',
        data: props.monthly.map((m) => configStore.convertTemp(m.avgMean)),
        borderColor: configStore.isDark ? '#f5f5f7' : '#1d1d1f',
        borderWidth: 2,
        tension: 0.42,
        pointRadius: 0,
        pointHoverRadius: 4,
        fill: false,
        order: 1,
      },
    ],
  }
})

const chartOptions = computed(() => {
  const isRain = props.mode === 'rain'
  const suffix = isRain ? 'mm' : configStore.unitSymbol

  return {
    maintainAspectRatio: false,
    responsive: true,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: {
        display: !isRain,
        position: 'bottom',
        labels: {
          color: ink.value,
          usePointStyle: true,
          pointStyle: 'circle',
          boxWidth: 8,
          padding: 18,
          font: { size: 12 },
        },
      },
      tooltip: {
        backgroundColor: configStore.isDark ? 'rgba(29,29,31,0.95)' : 'rgba(29,29,31,0.92)',
        padding: 12,
        cornerRadius: 10,
        displayColors: false,
        titleFont: { size: 13, weight: '600' },
        bodyFont: { size: 13 },
        callbacks: {
          label(context) {
            const value = context.raw
            if (Array.isArray(value)) {
              return `평균 최저 ${value[0]}${suffix} · 평균 최고 ${value[1]}${suffix}`
            }
            return `${context.dataset.label} ${value}${suffix}`
          },
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: { color: ink.value, font: { size: 12 } },
      },
      y: {
        grid: { color: gridColor.value, drawTicks: false },
        border: { display: false },
        ticks: {
          color: ink.value,
          font: { size: 12 },
          padding: 10,
          callback: (value) => `${value}${suffix}`,
        },
      },
    },
  }
})
</script>

<template>
  <div class="cchart" :style="{ height }">
    <Chart
      type="bar"
      :data="chartData"
      :options="chartOptions"
      class="cchart__canvas"
      :aria-label="mode === 'rain' ? '월별 강수량 그래프' : '월별 기온 그래프'"
    />
  </div>
</template>

<style scoped>
.cchart {
  width: 100%;
}

.cchart__canvas {
  height: 100%;
}
</style>
