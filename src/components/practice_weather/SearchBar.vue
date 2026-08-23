<script setup>
const props = defineProps({
  query: { type: String, default: '' },
})

const emit = defineEmits(['update-query'])

const handleInput = (event) => {
  emit('update-query', event.target.value)
}
</script>

<template>
  <div class="practice-section">
    <input :value="query" @input="handleInput" placeholder="내용을 입력하세요" />
    <!-- v-model은 한글 IME 조합(composition)로 인해 조합 중인 글자는 무시하므로, 직접 바인딩해야 실시간성을 정확히 반영 -->
  </div>
  <p>검색중인 도시: {{ query }}</p>
</template>
