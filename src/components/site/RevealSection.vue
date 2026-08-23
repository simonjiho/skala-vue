<script setup>
/* ---------------------------------------------------------------
 *  RevealSection.vue — 스크롤해서 화면에 들어오면 살짝 떠오르는 래퍼
 *
 *  apple.com 제품 페이지는 섹션이 스크롤에 맞춰 하나씩 나타납니다.
 *  화면에 들어왔는지는 브라우저 기본 API 인 IntersectionObserver 로 봅니다.
 * --------------------------------------------------------------- */
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  // 얼마나 보여야 "들어왔다"고 볼지 (0~1)
  threshold: { type: Number, default: 0.12 },
  // 등장 순서를 어긋나게 하고 싶을 때 (ms)
  delay: { type: Number, default: 0 },
})

const root = ref(null) // 관찰할 요소를 여기에 담아 둔다
const shown = ref(false)
let observer = null

onMounted(() => {
  // 관측 API 가 없는 환경이면 애니메이션 없이 그냥 보여준다
  if (!('IntersectionObserver' in window) || root.value === null) {
    shown.value = true
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          shown.value = true
          observer.disconnect() // 한 번 보여준 뒤엔 계속 감시할 필요가 없다
        }
      })
    },
    { threshold: props.threshold, rootMargin: '0px 0px -6% 0px' },
  )

  observer.observe(root.value)
})

onBeforeUnmount(() => {
  // 화면에서 빠질 때 끊지 않으면 관측이 계속 남는다
  if (observer) observer.disconnect()
})
</script>

<template>
  <div
    ref="root"
    class="reveal"
    :class="{ 'is-in': shown }"
    :style="{ transitionDelay: `${props.delay}ms` }"
  >
    <slot></slot>
  </div>
</template>
