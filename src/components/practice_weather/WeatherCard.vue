<script setup>
const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['click-detail'])

const showDetail = () => {
  emit('click-detail', props.item)
  //   return weatherList.value.filter((item) => item.name.includes(searchQuery.value))
}
</script>

<template>
  <div class="info">
    <p class="city">{{ props.item.name }} ({{ props.item.status }})</p>
    <p class="temp">현재 기온: {{ props.item.temp }}°C</p>
    <span v-if="props.item.temp >= 25" class="badge badge--hot">🔥 더움 (25도 이상)</span>
    <span v-else class="badge badge--cool">❄️ 선선함 (25도 미만)</span>
  </div>
  <button type="button" class="detail-btn" @click.stop="showDetail()">상세보기</button>
</template>

<style scoped>
.city {
  margin: 0 0 6px;
  font-size: 15px;
  font-weight: 600;
}
.temp {
  margin: 0 0 10px;
  font-size: 14px;
  color: #374151;
}

.detail-btn {
  padding: 6px 12px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  background: #f9fafb;
  font-size: 13px;
  cursor: pointer;
}

.badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 12px;
}
.badge--hot {
  background: #ffe3e3;
  color: #c92a2a;
}
.badge--cool {
  background: #dbeafe;
  color: #1e40af;
}
</style>
