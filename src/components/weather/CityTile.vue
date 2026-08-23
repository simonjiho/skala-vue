<script setup>
/* ----------------------------------------------------------------------------
 *  CityTile.vue — 홈 화면의 도시 타일 하나
 *  --------------------------------------------------------------------------
 *  apple.com 첫 화면의 제품 타일을 따라 만든 배치입니다.
 *
 *  과제 ③ 요구사항 3번: 상세보기에서 window.alert() 를 띄우지 않고 부모에게
 *  이벤트만 올려보냅니다(emit). 실제 화면 이동(router.push)은 부모인 View 가
 *  합니다. (3일차 §13)
 * -------------------------------------------------------------------------- */
import { computed } from 'vue'
import LandmarkArt from './LandmarkArt.vue'
import Skeleton from 'primevue/skeleton'
import { useConfigStore } from '@/stores/configStore'
import { useFavoriteStore } from '@/stores/favoriteStore'

const props = defineProps({
  city: { type: Object, required: true },
  weather: { type: Object, default: null },
  loading: { type: Boolean, default: false },
  // 'wide' 는 한 줄을 다 쓰는 큰 타일, 'half' 는 2단 그리드용
  size: { type: String, default: 'half' },
})

const emit = defineEmits(['detail', 'compare'])

const configStore = useConfigStore()
const favoriteStore = useFavoriteStore()

// 태그라인의 줄바꿈은 타일에서 공백으로 바꿔 한 줄로 쓴다
const headline = computed(() => props.city.tagline.replace(/\n/g, ' '))
const isSaved = computed(() => favoriteStore.isFavorite(props.city.id))
</script>

<template>
  <article
    class="ctile"
    :class="`ctile--${size}`"
    :style="{
      backgroundImage: `linear-gradient(to bottom, ${city.hero.from} 0%, ${city.hero.via} 56%, ${city.hero.to} 100%)`,
    }"
  >
    <!-- 랜드마크는 타일 아래쪽에 제 비율로 세워 둔다 (글자와 안 겹치게) -->
    <div class="ctile__art">
      <LandmarkArt :art="city.landmarks[0].art" ratio="auto" fit="contain" bare />
    </div>

    <div class="ctile__veil"></div>

    <div class="ctile__body">
      <p class="ctile__country">{{ city.country }}</p>
      <h3 class="ctile__name">{{ city.name }}</h3>
      <p class="ctile__line">{{ headline }}</p>

      <div class="cta-row cta-row--center ctile__cta">
        <button type="button" class="link-chevron ctile__link" @click="emit('detail', city)">
          자세히 보기
        </button>
        <button type="button" class="link-chevron ctile__link" @click="emit('compare', city)">
          기후 비교
        </button>
      </div>
    </div>

    <div class="ctile__now">
      <Skeleton v-if="loading" width="4.5rem" height="1.6rem" border-radius="12px" />
      <template v-else-if="weather">
        <span class="ctile__temp">{{ configStore.formatTemp(weather.temp) }}</span>
        <span class="ctile__status">{{ weather.status }}</span>
      </template>
      <span v-else class="ctile__status">실시간 정보 없음</span>
    </div>

    <button
      type="button"
      class="ctile__fav"
      :class="{ 'ctile__fav--on': isSaved }"
      :aria-label="isSaved ? `${city.name} 관심 해제` : `${city.name} 관심 등록`"
      @click.stop="favoriteStore.toggle(city.id)"
    >
      <i :class="isSaved ? 'pi pi-heart-fill' : 'pi pi-heart'"></i>
    </button>
  </article>
</template>

<style scoped>
.ctile {
  position: relative;
  overflow: hidden;
  border-radius: var(--r-tile);
  min-height: 460px;
  display: flex;
  align-items: flex-start;
  justify-content: center;
}

.ctile--wide {
  min-height: 560px;
}

.ctile__art {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: 0;
  width: min(100%, 380px);
  height: 58%;
  z-index: 1;
}

.ctile--wide .ctile__art {
  width: min(100%, 560px);
  height: 62%;
}

.ctile__art :deep(.lart) {
  height: 100%;
  border-radius: 0;
}

.ctile__veil {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 46%);
}

.ctile__body {
  position: relative;
  z-index: 3;
  padding: 44px 24px 0;
  text-align: center;
  color: #fff;
  max-width: 520px;
}

.ctile__country {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: rgba(255, 255, 255, 0.78);
  margin-bottom: 6px;
}

.ctile__name {
  font-size: clamp(34px, 4vw, 48px);
  line-height: 1.06;
  font-weight: 600;
  letter-spacing: -0.015em;
}

.ctile__line {
  margin-top: 8px;
  font-size: 17px;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.88);
}

.ctile__cta {
  margin-top: 14px;
}

.ctile__link {
  background: none;
  border: 0;
  padding: 0;
  cursor: pointer;
  color: #6bb6ff;
  font-size: 16px;
}

.ctile__link:hover {
  text-decoration: underline;
}

.ctile__now {
  position: absolute;
  z-index: 4;
  left: 20px;
  bottom: 18px;
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 7px 14px;
  border-radius: var(--r-pill);
  background: rgba(0, 0, 0, 0.42);
  backdrop-filter: blur(10px);
  color: #fff;
}

.ctile__temp {
  font-size: 19px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.ctile__status {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
}

.ctile__fav {
  position: absolute;
  z-index: 4;
  right: 16px;
  top: 16px;
  width: 34px;
  height: 34px;
  border: 0;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.34);
  backdrop-filter: blur(10px);
  color: rgba(255, 255, 255, 0.86);
  cursor: pointer;
  transition:
    transform 0.2s ease,
    color 0.2s ease;
}

.ctile__fav:hover {
  transform: scale(1.08);
}

.ctile__fav--on {
  color: #ff6b6b;
}

.ctile__fav i {
  font-size: 14px;
}

@media (max-width: 640px) {
  .ctile,
  .ctile--wide {
    min-height: 400px;
  }
}
</style>
