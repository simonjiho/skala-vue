<script setup>
/* TechSpecs.vue — apple.com "기술 사양" 표. 항목 배열을 받아서 <dl> 로 찍습니다.
   값이 null 이거나 undefined 인 줄은 아예 그리지 않습니다. 통신이 실패했을 때
   화면에 "undefined" 가 보이는 걸 막으려고 넣은 v-if 입니다. */
defineProps({
  title: { type: String, default: '기술 사양' },
  items: { type: Array, required: true }, // [{ label, value, note }]
})
</script>

<template>
  <section class="tspec">
    <h3 class="t-head tspec__title">{{ title }}</h3>
    <dl class="tspec__list">
      <template v-for="item in items" :key="item.label">
        <div v-if="item.value !== null && item.value !== undefined" class="spec-row">
          <dt>{{ item.label }}</dt>
          <dd>
            {{ item.value }}
            <span v-if="item.note" class="tspec__note">{{ item.note }}</span>
          </dd>
        </div>
      </template>
    </dl>
  </section>
</template>

<style scoped>
.tspec__title {
  margin-bottom: 6px;
}

.tspec__list {
  margin: 0;
}

.tspec__note {
  display: block;
  margin-top: 2px;
  font-size: 12px;
  color: var(--text-3);
}
</style>
