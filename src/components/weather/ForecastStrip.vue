<script setup>
/* ----------------------------------------------------------------------------
 *  ForecastStrip.vue — OpenWeatherMap 5일 / 3시간 예보
 *  --------------------------------------------------------------------------
 *  과제 ⑤ 요구사항 2번 "OpenWeatherMap 의 다른 API 를 추가하여 확장" 자리입니다.
 *
 *  날짜를 골라 보는 자리에는 PrimeVue DatePicker 를 썼습니다.
 *  달력과 최소·최대 날짜 제한을 직접 만들면 한참 걸립니다.
 * -------------------------------------------------------------------------- */
import { ref, computed, watch } from 'vue'
import DatePicker from 'primevue/datepicker'
import { useConfigStore } from '@/stores/configStore'

const props = defineProps({
  forecast: { type: Array, default: () => [] },
  accent: { type: String, default: '#0071e3' },
})

const configStore = useConfigStore()

const selectedDate = ref(null)

/** 'YYYY-MM-DD' → Date */
function toDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

/** Date → 'YYYY-MM-DD' */
function toIso(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

const minDate = computed(() => (props.forecast.length ? toDate(props.forecast[0].date) : null))
const maxDate = computed(() =>
  props.forecast.length ? toDate(props.forecast[props.forecast.length - 1].date) : null,
)

/** 지금 고른 날짜의 하루치 (3시간 간격) */
const selectedDay = computed(() => {
  if (!selectedDate.value || props.forecast.length === 0) return null
  const iso = toIso(selectedDate.value)
  return props.forecast.find((day) => day.date === iso) ?? null
})

const weekdays = ['일', '월', '화', '수', '목', '금', '토']

function dayLabel(iso) {
  const date = toDate(iso)
  return `${date.getMonth() + 1}/${date.getDate()} (${weekdays[date.getDay()]})`
}

function pickDay(iso) {
  selectedDate.value = toDate(iso)
}

// 예보 데이터가 들어오면 첫날을 자동으로 골라둔다
watch(
  () => props.forecast,
  (list) => {
    if (list.length > 0 && selectedDate.value === null) {
      selectedDate.value = toDate(list[0].date)
    }
  },
  { immediate: true },
)
</script>

<template>
  <div class="fstrip">
    <div class="fstrip__head">
      <div>
        <h3 class="t-head">앞으로 5일</h3>
        <p class="t-small">3시간 간격 예보 · OpenWeatherMap</p>
      </div>
      <DatePicker
        v-model="selectedDate"
        :min-date="minDate"
        :max-date="maxDate"
        date-format="yy-mm-dd"
        show-icon
        icon-display="input"
        placeholder="날짜 선택"
        class="fstrip__picker"
      />
    </div>

    <ul class="fstrip__days">
      <li v-for="day in forecast" :key="day.date">
        <button
          type="button"
          class="fday"
          :class="{ 'fday--on': selectedDay && selectedDay.date === day.date }"
          :style="{ '--fday-accent': accent }"
          @click="pickDay(day.date)"
        >
          <span class="fday__label">{{ dayLabel(day.date) }}</span>
          <img
            :src="`https://openweathermap.org/img/wn/${day.icon}@2x.png`"
            :alt="day.status"
            class="fday__icon"
            loading="lazy"
            width="48"
            height="48"
          />
          <span class="fday__status">{{ day.status }}</span>
          <span class="fday__temps">
            <strong>{{ configStore.formatTemp(day.max) }}</strong>
            <span class="fday__min">{{ configStore.formatTemp(day.min) }}</span>
          </span>
          <span class="fday__pop"><i class="pi pi-cloud"></i> {{ day.pop }}%</span>
        </button>
      </li>
    </ul>

    <div v-if="selectedDay" class="fstrip__slots">
      <p class="t-small fstrip__slots-title">{{ dayLabel(selectedDay.date) }} 시간대별 흐름</p>
      <div class="fstrip__slots-scroll">
        <div v-for="slot in selectedDay.slots" :key="slot.time" class="fslot">
          <span class="fslot__time">{{ slot.time }}</span>
          <img
            :src="`https://openweathermap.org/img/wn/${slot.icon}.png`"
            :alt="slot.status"
            width="34"
            height="34"
            loading="lazy"
          />
          <span class="fslot__temp">{{ configStore.formatTemp(slot.temp) }}</span>
          <span class="fslot__pop">{{ slot.pop }}%</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fstrip__head {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 22px;
}

.fstrip__picker :deep(.p-inputtext) {
  font-size: 14px;
  padding: 8px 12px;
}

.fstrip__days {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(128px, 1fr));
  gap: 10px;
}

.fday {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 16px 10px;
  border: 1px solid var(--hairline);
  border-radius: 16px;
  background: var(--bg-elev);
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    transform 0.2s ease;
}

.fday:hover {
  transform: translateY(-2px);
}

.fday--on {
  border-color: var(--fday-accent);
  box-shadow: 0 0 0 1px var(--fday-accent) inset;
}

.fday__label {
  font-size: 13px;
  font-weight: 600;
}

.fday__icon {
  width: 48px;
  height: 48px;
}

/* OpenWeatherMap 아이콘 중 구름 계열(03d·04d 등)은 거의 흰색이라
   밝은 카드 배경에 얹으면 형태가 안 보인다. 테두리를 그리는 대신
   옅은 그림자를 깔아 윤곽만 만든다. 어두운 테마에서는 배경이 어두워
   그림자가 묻히므로 한 규칙으로 양쪽을 덮는다. */
.fday__icon,
.fslot img {
  filter: drop-shadow(0 1px 1.5px rgba(0, 0, 0, 0.32));
}

.fday__status {
  font-size: 12px;
  color: var(--text-3);
}

.fday__temps {
  display: flex;
  align-items: baseline;
  gap: 7px;
  font-variant-numeric: tabular-nums;
}

.fday__temps strong {
  font-size: 17px;
  font-weight: 600;
}

.fday__min {
  font-size: 13px;
  color: var(--text-3);
}

.fday__pop {
  font-size: 11px;
  color: var(--c-rain);
}

.fstrip__slots {
  margin-top: 24px;
}

.fstrip__slots-title {
  margin-bottom: 10px;
}

.fstrip__slots-scroll {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 8px;
}

.fslot {
  flex: 0 0 auto;
  width: 78px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 12px 6px;
  border-radius: 14px;
  background: var(--bg-alt);
}

.fslot__time {
  font-size: 12px;
  color: var(--text-3);
}

.fslot__temp {
  font-size: 15px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.fslot__pop {
  font-size: 11px;
  color: var(--c-rain);
}
</style>
