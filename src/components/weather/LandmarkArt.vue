<script setup>
/* ----------------------------------------------------------------------------
 *  LandmarkArt.vue — 랜드마크 한 컷
 *  --------------------------------------------------------------------------
 *  도형은 landmarkArt.js 에 있고 여기서는 <path> 로 찍기만 합니다.
 *  하늘 그라디언트는 CSS 배경으로 깔고, 그 위에 투명한 SVG 로 실루엣만 올립니다.
 *  이렇게 해야 가로로 긴 히어로 영역에서도 건물이 제 비율로 섭니다.
 *
 *  fit
 *    'cover'   — 도형이 영역을 꽉 채우도록 확대 (타일 · 라인업용)
 *    'contain' — 도형을 원래 비율 그대로 아래쪽 가운데에 (히어로용)
 * -------------------------------------------------------------------------- */
import { computed } from 'vue'
import { landmarkArt } from '@/data/landmarkArt'

const props = defineProps({
  art: { type: String, required: true },
  from: { type: String, default: '#101a33' },
  via: { type: String, default: '#2b3a67' },
  to: { type: String, default: '#7f86c8' },
  ratio: { type: String, default: '4 / 5' },
  fit: { type: String, default: 'cover' }, // 'cover' | 'contain'
  // true 면 하늘(그라디언트)을 그리지 않고 실루엣만 올립니다.
  // 히어로처럼 배경을 바깥에서 따로 칠하는 자리에서 씁니다.
  bare: { type: Boolean, default: false },
})

const shapes = computed(() => landmarkArt[props.art] ?? [])

const skyStyle = computed(() => ({
  aspectRatio: props.ratio,
  backgroundImage: props.bare
    ? 'none'
    : `linear-gradient(to bottom, ${props.from} 0%, ${props.via} 58%, ${props.to} 100%)`,
}))

const preserve = computed(() => (props.fit === 'contain' ? 'xMidYMax meet' : 'xMidYMax slice'))

/** shape.l 이 켜진 도형만 밝은 잉크로 그린다 */
const INK_DARK = 'rgba(8, 10, 14, 0.88)'
const INK_LIGHT = 'rgba(255, 255, 255, 0.92)'

function inkOf(shape) {
  return shape.l ? INK_LIGHT : INK_DARK
}
</script>

<template>
  <figure class="lart" :style="skyStyle">
    <svg viewBox="0 0 200 260" :preserveAspectRatio="preserve" role="img" :aria-label="art">
      <path
        v-for="(shape, index) in shapes"
        :key="index"
        :d="shape.d"
        :fill="shape.s ? 'none' : inkOf(shape)"
        :stroke="shape.s ? inkOf(shape) : 'none'"
        :stroke-width="shape.w ?? 2"
        stroke-linecap="round"
        stroke-linejoin="round"
        :fill-rule="shape.r ?? 'nonzero'"
        :opacity="shape.o ?? 1"
      />
    </svg>

    <figcaption v-if="$slots.default" class="lart__cap">
      <slot></slot>
    </figcaption>
  </figure>
</template>

<style scoped>
.lart {
  position: relative;
  margin: 0;
  width: 100%;
  overflow: hidden;
  border-radius: var(--r-tile);
}

.lart svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.lart__cap {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 44px 20px 18px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.62), transparent);
  color: #fff;
}
</style>
