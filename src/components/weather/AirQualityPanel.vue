<script setup>
/* ----------------------------------------------------------------------------
 *  AirQualityPanel.vue — OpenWeatherMap 대기 오염도 (/air_pollution)
 *
 *  과제 ⑤ 요구사항 2번의 두 번째 확장 API 입니다.
 *  같은 25도라도 PM2.5 가 60이면 밖에 나갈 수 있는 날이 아니어서 붙였습니다.
 *  AQI 등급(1~5)은 PrimeVue Knob 을 읽기 전용으로 놓고 원형 게이지로 씁니다.
 * -------------------------------------------------------------------------- */
import { computed } from 'vue'
import Knob from 'primevue/knob'
import { AQI_LABELS } from '@/api/weatherApi'

const props = defineProps({
  air: { type: Object, default: null },
})

const AQI_COLORS = ['#8e8e93', '#34c759', '#a3d139', '#ffa62b', '#ff6b35', '#c93a3a']

const grade = computed(() => (props.air ? props.air.aqi : 0))
const gradeLabel = computed(() => AQI_LABELS[grade.value] ?? '—')
const gradeColor = computed(() => AQI_COLORS[grade.value] ?? AQI_COLORS[0])

// 세계보건기구 일평균 권고치를 기준선 삼아 막대 길이를 잡는다
const pollutants = computed(() => {
  if (!props.air) return []
  return [
    { key: 'pm25', label: '초미세먼지 PM2.5', value: props.air.pm25, guide: 15, unit: '㎍/㎥' },
    { key: 'pm10', label: '미세먼지 PM10', value: props.air.pm10, guide: 45, unit: '㎍/㎥' },
    { key: 'o3', label: '오존 O₃', value: props.air.o3, guide: 100, unit: '㎍/㎥' },
    { key: 'no2', label: '이산화질소 NO₂', value: props.air.no2, guide: 25, unit: '㎍/㎥' },
  ].map((item) => ({
    ...item,
    value: Math.round(item.value),
    percent: Math.max(3, Math.min(100, Math.round((item.value / (item.guide * 2)) * 100))),
    over: item.value > item.guide,
  }))
})
</script>

<template>
  <div v-if="air" class="aqp">
    <div class="aqp__gauge">
      <Knob
        :model-value="grade"
        :min="0"
        :max="5"
        :size="132"
        :stroke-width="10"
        readonly
        :value-color="gradeColor"
        :value-template="`${grade}`"
      />
      <div class="aqp__gauge-text">
        <p class="aqp__grade" :style="{ color: gradeColor }">{{ gradeLabel }}</p>
        <p class="t-caption">대기질 지수 (1 좋음 ~ 5 매우 나쁨)</p>
      </div>
    </div>

    <ul class="aqp__list">
      <li v-for="item in pollutants" :key="item.key" class="aqp__row">
        <div class="aqp__row-head">
          <span class="aqp__row-label">{{ item.label }}</span>
          <span class="aqp__row-value" :class="{ 'aqp__row-value--over': item.over }">
            {{ item.value }}<span class="aqp__row-unit">{{ item.unit }}</span>
          </span>
        </div>
        <div class="aqp__track">
          <div
            class="aqp__fill"
            :style="{ width: `${item.percent}%`, background: item.over ? '#ff6b35' : '#34c759' }"
          ></div>
          <span class="aqp__guide" :title="`WHO 권고 ${item.guide}${item.unit}`"></span>
        </div>
      </li>
    </ul>

    <p class="t-caption aqp__foot">
      가는 세로선은 세계보건기구(WHO) 일평균 권고 수준이고, 이 선을 넘은 값은 주황색입니다.
    </p>
  </div>

  <p v-else class="t-body">대기질 정보를 불러오지 못했습니다.</p>
</template>

<style scoped>
.aqp {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 34px;
  align-items: center;
}

.aqp__gauge {
  text-align: center;
}

.aqp__gauge-text {
  margin-top: 8px;
}

.aqp__grade {
  font-size: 19px;
  font-weight: 600;
}

.aqp__list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.aqp__row + .aqp__row {
  margin-top: 16px;
}

.aqp__row-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 6px;
}

.aqp__row-label {
  font-size: 14px;
  color: var(--text-2);
}

.aqp__row-value {
  font-size: 16px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.aqp__row-value--over {
  color: #ff6b35;
}

.aqp__row-unit {
  font-size: 11px;
  font-weight: 400;
  color: var(--text-3);
  margin-left: 3px;
}

.aqp__track {
  position: relative;
  height: 6px;
  border-radius: var(--r-pill);
  background: color-mix(in srgb, var(--text) 10%, transparent);
  overflow: visible;
}

.aqp__fill {
  height: 100%;
  border-radius: var(--r-pill);
  transition: width 0.9s cubic-bezier(0.28, 0.11, 0.32, 1);
}

.aqp__guide {
  position: absolute;
  top: -3px;
  left: 50%;
  width: 1px;
  height: 12px;
  background: var(--text-3);
  opacity: 0.6;
}

.aqp__foot {
  grid-column: 1 / -1;
}

@media (max-width: 640px) {
  .aqp {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}
</style>
