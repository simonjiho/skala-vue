<script setup>
/* ----------------------------------------------------------------------------
 *  UnitToggler.vue — 과제 ④ 요구사항 1·2. 단위를 바꾸는 UI 를 만들어
 *  Navigation Bar 옆(GlobalNav.vue)에 두었습니다.
 *
 *  버튼 두 개를 직접 만들면 지금 뭐가 켜져 있는지 표시하는 것부터
 *  role="radiogroup" 같은 접근성 처리까지 손으로 해야 해서 SelectButton 을 썼습니다.
 * -------------------------------------------------------------------------- */
import { computed } from 'vue'
import SelectButton from 'primevue/selectbutton'
import { useConfigStore } from '@/stores/configStore'

defineProps({
  compact: { type: Boolean, default: false },
})

const configStore = useConfigStore()

const options = [
  { label: '℃', value: 'celsius' },
  { label: '℉', value: 'fahrenheit' },
]

// SelectButton 이 v-model 을 쓰므로 스토어 값과 이어 주는 computed 를 둔다.
// state 를 직접 건드리지 않고 setUnit 액션을 거치게 했다 (Ch.7 §5)
const selected = computed({
  get: () => configStore.unit,
  set: (value) => configStore.setUnit(value),
})
</script>

<template>
  <div class="unit-toggler" :class="{ 'unit-toggler--compact': compact }">
    <span v-if="!compact" class="unit-toggler__label">온도 단위</span>
    <SelectButton
      v-model="selected"
      :options="options"
      option-label="label"
      option-value="value"
      :allow-empty="false"
      aria-labelledby="온도 단위 선택"
      size="small"
    />
  </div>
</template>

<style scoped>
.unit-toggler {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.unit-toggler__label {
  font-size: 13px;
  color: var(--text-3);
}

.unit-toggler :deep(.p-selectbutton) {
  border-radius: var(--r-pill);
  overflow: hidden;
}

.unit-toggler :deep(.p-togglebutton) {
  font-size: 13px;
  padding: 4px 12px;
  border-radius: var(--r-pill);
}
</style>
