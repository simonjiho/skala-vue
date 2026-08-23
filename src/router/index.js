/* ============================================================================
 *  router/index.js — 과제 ③ Weather Router
 *  ---------------------------------------------------------------------------
 *  요구사항 1번 : 지연 로딩(Lazy Loading) + Catch-all Route 적용
 *  요구사항 6번 : 정의된 view 외에 본인의 추가 view 를 작성하고 라우팅
 *                 → /compare, /support, /qna 세 개를 더 붙였습니다.
 *
 *  첫 화면(WeatherHomeView)만 정적 import 입니다. 어차피 무조건 열리는 화면이라
 *  쪼개 봐야 요청만 한 번 더 나가서요. 나머지는 전부 () => import() 지연 로딩.
 * ========================================================================== */
import { createRouter, createWebHistory } from 'vue-router'
import WeatherHomeView from '@/views/WeatherHomeView.vue'

// 고객 지원 페이지가 '어떤 라우트가 지연 로딩인지' 표로 보여주려고 이 배열을 그대로 읽어갑니다.
// (router.getRoutes() 는 이미 한 번 열어본 화면의 component 가 함수에서 객체로 바뀌어 있어서
//  지연 로딩 여부를 구분할 수 없었습니다)
export const routes = [
  {
    path: '/',
    name: 'WeatherHome',
    component: WeatherHomeView,
    // 홈은 meta.title 을 두지 않습니다. 아래 가드의 기본값('Skala Weather')이 쓰여서
    // 탭 제목이 'Skala Weather — Skala Weather' 로 두 번 나오는 걸 막습니다.
    meta: { nav: 'home' },
  },
  {
    // 동적 경로 매칭. route.params.cityId 로 어떤 도시인지 받는다
    path: '/city/:cityId',
    name: 'WeatherDetail',
    component: () => import('@/views/WeatherDetailView.vue'),
    meta: { title: '도시 상세', nav: 'city' },
  },
  {
    path: '/compare',
    name: 'WeatherCompare',
    component: () => import('@/views/WeatherCompareView.vue'),
    meta: { title: '도시 비교', nav: 'compare' },
  },
  {
    path: '/about',
    name: 'WeatherAbout',
    component: () => import('@/views/WeatherAboutView.vue'),
    meta: { title: '서비스 소개', nav: 'about' },
  },
  {
    path: '/support',
    name: 'Support',
    component: () => import('@/views/SupportView.vue'),
    meta: { title: '고객 지원', nav: 'support' },
  },
  {
    path: '/qna',
    name: 'Qna',
    component: () => import('@/views/QnaView.vue'),
    meta: { title: 'Q&A 노트', nav: 'qna' },
  },
  {
    // Catch-all. 위 어느 것과도 안 맞으면 전부 여기로 온다
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: '페이지를 찾을 수 없음' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,

  // SPA 는 화면만 갈아끼우기 때문에 스크롤 위치가 그대로 남습니다.
  // 도시 페이지로 넘어갔는데 중간부터 보이는 게 이상해서 맨 위로 올려줍니다.
  // (뒤로 가기는 원래 보던 위치를 되살립니다)
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth', top: 88 }
    return { top: 0 }
  },
})

// Navigation Guard (3일차 §37) — 여기서는 권한 검사가 아니라 브라우저 탭 제목을 맞춥니다.
// ⚠️ 강의에서 배운 next() 콜백 방식은 vue-router 5 에서 경고가 뜹니다.
//    "통과시킬 땐 아무것도 반환하지 않는다" 는 지금 방식으로 적었습니다.
router.beforeEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} — Skala Weather` : 'Skala Weather'
})

export default router
