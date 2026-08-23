<script setup>
/* ----------------------------------------------------------------------------
 *  CompareChart.vue — 여러 도시의 월 평균 기온을 겹쳐 그린 그래프
 *  --------------------------------------------------------------------------
 *  이 사이트에서 제일 하고 싶었던 화면입니다.
 *  여섯 줄을 겹쳐 놓으면 시드니 한 줄만 봉우리와 골이 뒤집혀 있는 게
 *  설명 없이 바로 보입니다.
 * -------------------------------------------------------------------------- */
import { computed } from 'vue'
import Chart from 'primevue/chart'
import { MONTH_LABELS } from '@/api/climateApi'
import { useConfigStore } from '@/stores/configStore'

const props = defineProps({
  // [{ id, name, accent, monthly }]
  series: { type: Array, required: true },
  focusId: { type: String, default: '' },
  height: { type: String, default: '420px' },
})

const configStore = useConfigStore()

const ink = computed(() => (configStore.isDark ? '#a1a1a6' : '#6e6e73'))
const gridColor = computed(() =>
  configStore.isDark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.08)',
)

/**
 * '#ff6b35' 같은 색 문자열을 rgba 로 바꿔서 투명도를 준다.
 * Chart.js dataset 에는 opacity 속성이 없어서 색 자체를 흐리게 만든다.
 */
function fade(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

const chartData = computed(() => ({
  labels: MONTH_LABELS,
  datasets: props.series.map((item) => {
    // 고른 도시가 있으면 그 줄만 진하게, 나머지는 흐리게 (apple.com 비교표와 같은 방식)
    const dimmed = props.focusId !== '' && props.focusId !== item.id
    return {
      label: item.name,
      data: item.monthly.map((m) => configStore.convertTemp(m.avgMean)),
      borderColor: dimmed ? fade(item.accent, 0.22) : item.accent,
      backgroundColor: dimmed ? fade(item.accent, 0.22) : item.accent,
      borderWidth: dimmed ? 1.5 : 3,
      tension: 0.42,
      pointRadius: 0,
      pointHoverRadius: 5,
      fill: false,
    }
  }),
}))

const chartOptions = computed(() => ({
  maintainAspectRatio: false,
  responsive: true,
  interaction: { mode: 'index', intersect: false },
  plugins: {
    // 위쪽에 직접 만든 도시 칩이 범례 역할을 하므로 Chart.js 범례는 끈다
    legend: { display: false },
    tooltip: {
      backgroundColor: 'rgba(29,29,31,0.94)',
      padding: 12,
      cornerRadius: 10,
      titleFont: { size: 13, weight: '600' },
      bodyFont: { size: 13 },
      callbacks: {
        label: (context) => `${context.dataset.label} ${context.raw}${configStore.unitSymbol}`,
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
        callback: (value) => `${value}${configStore.unitSymbol}`,
      },
    },
  },
}))
</script>

<template>
  <div class="cmpchart" :style="{ height }">
    <Chart type="line" :data="chartData" :options="chartOptions" class="cmpchart__canvas" />
  </div>
</template>

<style scoped>
.cmpchart {
  width: 100%;
}

.cmpchart__canvas {
  height: 100%;
}
</style>
