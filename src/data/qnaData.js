/*  qnaData.js — Q&A 노트 원본 데이터
 *
 *  answer 가 null 이면 답변 칸이 안 그려지고 상단 통계의 "답변 대기" 로 잡힙니다.
 *  myNote 를 비워 두면 "내 정리" 칸도 안 그려집니다.
 *  목록은 date 오름차순입니다. 같은 날짜끼리는 이 배열 순서를 그대로 따르니,
 *  앞뒤로 이어지는 질문은 물어본 순서대로 넣으면 됩니다.
 */

/** 화면 위쪽 필터 버튼이 이 배열을 그대로 쓴다 */
export const qnaCategories = [
  '전체',
  'Vue 기본 문법',
  'Composition API',
  'Component',
  'Vue Router',
  'Pinia',
  'Axios · API',
  'UI Library',
  'Build · 배포',
  '실무 · 진로',
]

export const qnaEntries = [
  {
    id: 'qna-001',
    date: '2026-08-19',
    category: 'Vue 기본 문법',
    tags: ['v-on', 'modifier', '이벤트'],
    question: '@keyup.enter 는 Vue 만의 문법인가요? keydown 으로도 쓸 수 있나요?',
    answer: {
      text: '한 덩어리로 외우지 말고 @ + keyup + .enter + 실행할 함수, 네 조각으로 끊어 보라고 했다. @ 는 v-on 의 축약, keyup 은 원래 브라우저에 있는 DOM 이벤트, .enter 는 Vue 가 붙여 주는 수식어(modifier)다. 그래서 keydown 도 당연히 되고, 키를 꾹 누르고 있으면 keydown 은 반복 발생하지만 keyup 은 뗄 때 한 번만 발생한다는 차이가 있다. 수식어에는 .enter .esc .space 같은 키 수식어 말고도 .stop(stopPropagation) .prevent(preventDefault) .once .passive 같은 이벤트 수식어가 같은 체계 안에 있고, @keydown.ctrl.enter 처럼 이어 붙일 수도 있다.',
      source: 'Claude',
    },
    myNote: '',
    isSample: false,
  },
  {
    id: 'qna-002',
    date: '2026-08-19',
    category: 'Composition API',
    tags: ['watch', 'side effect', 'alert'],
    question:
      'window.alert 이 호출되는 것을 watch 로 감시하는 이벤트를 추가하고 싶은데 어떻게 하나요?',
    answer: {
      text: '개념부터 갈라줬다. watch 는 ref · computed 같은 반응형 데이터의 변화를 감시하는 기능이지 함수 호출을 감시하는 기능이 아니고, window.addEventListener("alert") 같은 이벤트는 브라우저에 아예 존재하지 않는다. alert 는 이벤트가 아니라 window 객체의 메서드일 뿐이다. 그래서 Vue 답게 쓰려면 selectedCityInfo 가 바뀐 것을 watch 가 감지하고, alert 는 그때 실행되는 부수 효과(side effect)로 두는 구조가 맞다. 호출 자체를 세고 싶다면 showAlert() 처럼 감싸는 함수를 만들면 된다.',
      source: 'Claude',
    },
    myNote:
      '질문 자체가 잘못 잡혀 있었다. alert 가 호출되는 걸 감시하려고 했는데 watch 가 볼 수 있는 건 ref 나 computed 같은 반응형 데이터다. 도시를 고르면 selectedCityInfo 가 바뀌니까 그쪽을 watch 하고, alert 는 그 콜백 안에서 부르는 것으로 고쳤다.',
    isSample: false,
  },
  {
    id: 'qna-003',
    date: '2026-08-19',
    category: 'Vue 기본 문법',
    tags: ['alert', 'confirm', 'blocking'],
    question: '그러면 alert 를 닫은 시점을 알아내려면 close 이벤트 같은 것을 붙여야 하나요?',
    answer: {
      text: 'window.alert 은 사용자가 확인을 누를 때까지 자바스크립트 실행 자체를 멈추는(blocking) 함수라서, alert 다음 줄이 곧 닫힌 뒤다. 별도의 이벤트를 붙일 필요가 없다. 굳이 상태로 관리하고 싶으면 alertClosed 같은 ref 를 두고 alert 뒤에 true 로 바꿔 watch 로 받을 수 있지만, 실무에서는 그냥 다음 줄에 쓰면 된다. 덧붙여 alert 는 닫혔다는 사실만 알려주고 confirm 은 확인과 취소 중 무엇으로 닫았는지까지 반환값으로 알려준다는 차이가 있다.',
      source: 'Claude',
    },
    myNote: '',
    isSample: false,
  },
  {
    id: 'qna-004',
    date: '2026-08-19',
    category: 'Composition API',
    tags: ['watch', 'ref', '디버깅', 'deep'],
    question:
      'showDetail 에서 selectedCityInfo 를 바꾸는데 watch 콜백이 한 번도 안 돕니다. deep: true 도 줘 봤는데 그대로입니다. 왜 그런가요?',
    answer: {
      text: '원인이 두 개였다. 첫째, showDetail(item) 으로 넘긴 item 은 ref 가 아니라 그냥 객체라서 cityInfo.value 가 undefined 이고, 결국 selectedCityInfo 에 undefined 를 넣고 있었다. 둘째, 그걸 고쳐도 같은 함수 안에서 null → 객체 → null 로 되돌리기 때문에, 기본 스케줄링에서는 Vue 가 콜백을 돌릴 차례에 값이 이미 원래대로 돌아와 있어 변화가 없는 것으로 처리될 수 있다. 확인용으로 sync 를 붙여 보라고 했고, 객체를 통째로 교체하는 경우라 deep: true 는 필요 없다고 했다.',
      source: 'Claude',
    },
    myNote:
      'cityInfo.value 는 내 실수였다. ref 를 넘기는 것과 ref 에서 꺼낸 값을 넘기는 것을 헷갈렸다. 더 배운 건 두 번째다. 값을 바꿨는데 watch 가 안 돈다고 해서 반응성이 깨졌다고 단정하면 안 되고, 내가 바꾼 뒤 같은 tick 안에서 되돌려 놓지는 않았는지를 먼저 봐야 한다. deep 은 selectedCityInfo.value.temp = 30 처럼 객체 안쪽을 고칠 때 필요한 옵션이지 지금 상황과는 상관이 없었다.',
    isSample: false,
  },
  {
    id: 'qna-005',
    date: '2026-08-19',
    category: 'Composition API',
    tags: ['watch', 'flush', '반응성', '스케줄링'],
    question:
      "바로 위에서 붙여 본 flush: 'sync' 는 정확히 뭔가요? 이걸 주면 콜백이 즉시 실행되는데, 그러면 watch 는 기본적으로는 왜 값이 바뀌는 즉시 실행되지 않나요?",
    answer: {
      text: "flush 옵션이 콜백의 실행 시점을 정한다. 기본값 'pre' 는 컴포넌트 DOM 업데이트 직전, 'post' 는 업데이트 직후, 'sync' 는 상태가 바뀌는 그 자리에서 즉시 실행된다. 기본값이 'pre' 인 이유는, count.value 를 연달아 네 번 바꿔도 콜백을 네 번 돌리지 않고 변경사항을 모아서 한 번만 처리하기 위해서다. 교수님께 같은 것을 여쭤봤을 때는 \"매번 감시하고 있지 않는 것은 성능을 위한 선택이다\" 라고 하셨다.",
      source: 'Claude · 수업 중',
    },
    myNote:
      '교수님이 성능 때문이라고 하신 말씀이 여기서 이어졌다. 값을 바꿔도 콜백은 그 자리에서 안 돌고, 스케줄러에 올라갔다가 DOM 업데이트 직전에 한 번 돈다. 최종 프로젝트에서는 sync 를 안 쓰고 기본값 그대로 뒀다. 실행 순서를 눈으로 확인해야 할 곳이 없었다.',
    isSample: false,
  },
  // 4일차 (8/21). Router 와 배포를 하다가 프레임워크 이야기로 번진 날이다.
  // 006 SPA 주소로 직접 진입, 007 Node·npm 관계, 008 React 기반이란,
  // 009 그래서 Next.js 가 더해 주는 것.
  {
    id: 'qna-006',
    date: '2026-08-21',
    category: 'Vue Router',
    tags: ['SPA', 'catch-all', 'fallback', '배포'],
    question:
      'Vue 가 SPA 라면, /a/b/c/d 처럼 임의의 긴 주소로 처음부터 직접 들어오면 어떻게 처리되나요?',
    answer: {
      text: '앱 안에서 RouterLink 로 이동할 때는 서버 요청이 없지만, 주소창에 직접 치고 들어오면 브라우저가 그 경로를 서버에 요청한다는 것부터 짚어줬다. 그래서 서버에 없는 경로는 전부 index.html 로 보내라는 fallback 설정이 있어야 하고(Nginx 라면 try_files $uri $uri/ /index.html), 그다음에야 Vue 가 실행되어 catch-all 라우트가 404 화면을 띄운다. 서버 설정을 건드릴 수 없으면 createWebHashHistory 로 # 뒤를 쓰는 방법이 있고, 주소가 정말 극단적으로 길면 Vue 까지 오기 전에 414 URI Too Long 이 날 수도 있다.',
      source: 'Claude',
    },
    myNote:
      'catch-all 만 있으면 다 되는 줄 알았는데 서버 쪽이 반쪽이었다. router/index.js 의 /:pathMatch(.*)* 는 Vue 가 실행된 뒤에만 동작한다. 지금은 npm run dev 와 npm run preview 에서 Vite 가 알아서 index.html 로 돌려주기 때문에 잘 되는 것이고, 정적 호스팅에 dist 만 그대로 올리면 /city/seoul 직접 접속이 서버 404 로 끝날 수 있다. 배포처의 SPA fallback 설정은 아직 안 넣었으니 올릴 때 반드시 확인할 것.',
    isSample: false,
  },
  {
    id: 'qna-007',
    date: '2026-08-21',
    category: '실무 · 진로',
    tags: ['Node.js', 'npm', 'Next.js', '생태계'],
    question: 'Next.js 와 Vue.js, Node.js, npm 은 서로 어떤 관계인가요?',
    answer: {
      text: '같은 층위의 기술이 아니라 역할이 다르다고 정리해 줬다. Node.js 는 자바스크립트를 브라우저 밖에서 실행하는 환경, npm 은 그 위에서 패키지를 설치하고 명령을 돌리는 도구, Vue.js 는 화면을 만드는 UI 프레임워크, Next.js 는 React 기반의 풀스택 웹 프레임워크다. Vue SPA 의 결과물이 정적 파일이어도 개발하고 빌드하는 과정에는 Node.js 를 쓴다는 점도 짚어줬다.',
      source: 'Claude',
    },
    myNote:
      'Vue 를 쓰는데 왜 Node 를 깔아야 하는지가 계속 걸렸는데 여기서 풀렸다. Node 는 결과물이 아니라 도구 쪽이다. npm run dev 와 npm run build 를 돌리는 것이 Node 이고, 브라우저에 올라가는 건 그 결과물인 dist 다.',
    isSample: false,
  },
  {
    id: 'qna-008',
    date: '2026-08-21',
    category: '실무 · 진로',
    tags: ['React', 'Next.js', 'Nuxt'],
    question: 'Next.js 가 "React 기반" 이라는 게 정확히 무슨 뜻인가요?',
    answer: {
      text: 'Next.js 가 React 를 대체하는 게 아니라 React 위에 라우팅 · 서버 렌더링 · API · 빌드 최적화를 얹은 구조다. 화면은 여전히 React 컴포넌트와 JSX 로 쓰고, 그 파일을 어떤 URL 에 연결할지와 서버에서 렌더링할지는 Next.js 가 맡는다. 그래서 비교는 Vue 와 Next.js 가 아니라 Vue ↔ React, Nuxt ↔ Next.js 로 짝을 지어야 맞다.',
      source: 'Claude',
    },
    myNote:
      'Vue 진영의 대응물이 Nuxt 라는 것을 이때 처음 알았다. 지금 내가 Vue 에 Vue Router 와 Pinia 를 손으로 골라 붙여 쓰고 있는 것이, Nuxt 를 쓰면 상당 부분 프레임워크가 정해 주는 형태가 된다는 뜻이기도 하다.',
    isSample: false,
  },
  {
    id: 'qna-009',
    date: '2026-08-21',
    category: '실무 · 진로',
    tags: ['SSR', 'SSG', '서버 컴포넌트', 'CSR', '배포'],
    question:
      '그러면 Next.js 가 React 에 더해 준다는 기능 여섯 가지가 각각 뭔가요? Vue SPA 와는 뭐가 달라지나요?',
    answer: {
      text: '파일 기반 라우팅(폴더 구조가 곧 URL 이라 routes 배열을 따로 안 쓴다), SSR(요청 시점에 서버가 HTML 을 완성해 보낸다), SSG(빌드할 때 HTML 을 미리 만들어 둔다), 서버 컴포넌트(브라우저로 코드를 보내지 않고 서버에서 실행되며 DB 를 직접 읽을 수 있다), Route Handlers(API 를 같은 프로젝트 안에 둔다), 빌드 · 배포 최적화 순으로 설명했다. 핵심 대비는, Vue SPA 는 껍데기 HTML 을 받아 브라우저에서 화면을 그리는 CSR 인 반면 Next.js 는 서버가 내용이 채워진 HTML 을 만들어 보낼 수 있다는 점이다. 그래서 Vue SPA 는 정적 호스팅으로 끝나지만 Next.js 는 서버 기능을 쓰는 순간 실행 환경이 필요해진다.',
      source: 'Claude',
    },
    myNote:
      '지금 내 사이트가 정확히 CSR 이다. 처음 받는 index.html 에는 도시 이름도 기온도 없고, js 가 실행된 뒤에 Open-Meteo 와 OpenWeatherMap 을 불러서 화면을 채운다. 상세 페이지에 Skeleton 을 깔아 둔 것도 그 빈 시간을 메우기 위해서다. SSR 이었다면 그 자리에 이미 값이 들어와 있었을 것이다. 다음에 볼 것은 hydration — 서버에서 이미 그려서 보냈는데 브라우저에서 또 프레임워크가 필요한 이유.',
    isSample: false,
  },
]
