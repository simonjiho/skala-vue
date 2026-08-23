<script setup>
/* MetricBar.vue — apple.com 이 "M4 대비 1.8배" 를 보여줄 때 쓰는 가로 막대 한 줄.
   받은 value 를 max 에 대한 비율로 바꿔 막대 길이만 잡습니다. */
import { computed } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  value: { type: Number, required: true },
  max: { type: Number, required: true },
  unit: { type: String, default: '' },
  accent: { type: String, default: '#0071e3' },
  note: { type: String, default: '' },
  // 대표로 내세울 지표인지 (값 글자를 키운다)
  highlight: { type: Boolean, default: false },
})

const percent = computed(() => {
  if (props.max <= 0) return 0
  const ratio = (props.value / props.max) * 100
  // 0 이어도 막대가 아예 안 보이면 허전해서 최소 2% 는 남긴다
  return Math.max(2, Math.min(100, Math.round(ratio)))
})
</script>

<template>
  <div class="mbar" :class="{ 'mbar--on': highlight }">
    <div class="mbar__head">
      <span class="mbar__label">{{ label }}</span>
      <span class="mbar__value">
        {{ value }}<span class="mbar__unit">{{ unit }}</span>
      </span>
    </div>

    <div class="mbar__track">
      <div
        class="mbar__fill"
        :style="{ width: `${percent}%`, background: accent }"
        role="img"
        :aria-label="`${label} ${value}${unit}`"
      ></div>
    </div>

    <p v-if="note" class="mbar__note">{{ note }}</p>
  </div>
</template>

<style scoped>
.mbar + .mbar {
  margin-top: 22px;
}

.mbar__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;
}

.mbar__label {
  font-size: 15px;
  color: var(--text-2);
}

.mbar__value {
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.015em;
  font-variant-numeric: tabular-nums;
}

.mbar--on .mbar__value {
  font-size: 26px;
}

.mbar__unit {
  font-size: 14px;
  font-weight: 400;
  color: var(--text-3);
  margin-left: 2px;
}

.mbar__track {
  height: 8px;
  border-radius: var(--r-pill);
  background: color-mix(in srgb, var(--text) 10%, transparent);
  overflow: hidden;
}

.mbar__fill {
  height: 100%;
  border-radius: var(--r-pill);
  transition: width 1s cubic-bezier(0.28, 0.11, 0.32, 1);
}

.mbar__note {
  margin-top: 7px;
  font-size: 12px;
  color: var(--text-3);
}
</style>
