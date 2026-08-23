/*  handsOnData.js — 과제 ①~⑧ 진행 기록
 *
 *  강의자료의 파란 배경 "Hands on" 페이지 요구사항과, 그걸 이 프로젝트 어디에
 *  구현했는지를 한 곳에 모아 뒀습니다. /support 페이지가 이 배열을 읽어 화면을 만듭니다.
 *
 *  ⚠️ 과제 ①~③ 은 같은 화면을 이어서 고친 것이라 결과물이 하나입니다.
 *     한 항목으로 합치고, 단계별 내용은 stages 배열에 남겼습니다.
 */

export const handsOn = [
  {
    id: 'ho-1',
    no: '과제 ①~③',
    title: 'Weather Mockup · Composition · Component',
    chapter: 'Ch.4~5 Hands on',
    day: '2~3일차 · 8/19~20',
    icon: 'pi pi-objects-column',
    summary:
      '하드코딩한 뼈대(①)에 반응형 계산을 얹고(②) 컴포넌트로 쪼갠(③) 마지막 상태가 아래 결과물이다. 단계별로 무엇을 했는지는 아래에 따로 적었다.',
    // 화면은 이 배열을 돌면서 소제목을 만든다
    stages: [
      {
        no: '과제 ①',
        title: 'Weather Mockup',
        chapter: 'Ch.4 Hands on',
        day: '2일차 · 8/19',
        summary: '데이터를 하드코딩해 두고 화면 뼈대를 먼저 세운다.',
        requirements: [
          'ref() 로 도시 목록을 만들고 v-for 로 카드 렌더링',
          'v-if / v-else 로 기온에 따른 배지 분기',
          'v-on 으로 클릭 이벤트 연결',
        ],
        files: ['src/components/practice_weather/WeatherMockup.vue'],
      },
      {
        no: '과제 ②',
        title: 'Weather Composition',
        chapter: 'Ch.4 Hands on',
        day: '3일차 · 8/20',
        summary: 'ref 로만 그려 두었던 화면에 computed · watch · watchEffect 를 붙인다.',
        requirements: [
          'computed 로 검색어에 맞는 목록만 걸러내기',
          'watchEffect 로 검색 결과에 따라 안내 문구 자동 갱신',
          'watch 로 선택된 도시가 바뀔 때 로그 남기기',
        ],
        files: ['src/components/practice_weather/WeatherParent.vue'],
      },
      {
        no: '과제 ③',
        title: 'Weather Component',
        chapter: 'Ch.5 Hands on',
        day: '3일차 · 8/20',
        summary: '한 덩어리였던 화면을 부모 · 자식 컴포넌트로 쪼갠다.',
        requirements: [
          'BaseDashboardCard — 이름 있는 슬롯(named slot)으로 머리말 받기',
          'SearchBar — props 로 검색어를 받고 emit 으로 올려보내기',
          'WeatherCard — props 로 도시 하나를 받고 상세보기를 emit',
        ],
        files: [
          'src/components/practice_weather/BaseDashboardCard.vue',
          'src/components/practice_weather/SearchBar.vue',
          'src/components/practice_weather/WeatherCard.vue',
          'src/components/practice_weather/WeatherParent.vue',
        ],
      },
    ],
    demo: 'mockup',
    troubles: [],
  },
  {
    id: 'ho-4',
    no: '과제 ④',
    title: 'Weather Router',
    chapter: 'Ch.6 Hands on',
    day: '4일차 · 8/21',
    icon: 'pi pi-directions',
    summary:
      '한 화면짜리 앱을 여러 페이지로 나누고 주소로 넘나든다. 추가 view 세 개도 여기서 만들었다.',
    requirements: [
      'Vue Router 설정 — 지연 로딩(Lazy Loading) + Catch-all Route',
      'App.vue 에 Navigation Bar(RouterLink) + RouterView 배치',
      'WeatherHomeView — WeatherParent 를 대체. window.alert() 를 router.push 로 교체',
      'WeatherDetailView — route.params.cityId 기반으로 Mount 시점에 도시 선택',
      'WeatherAboutView — 서비스 소개 + 메인으로 돌아가기',
      '★ 정의된 view 외에 본인의 추가 view 를 작성하고 라우팅',
    ],
    files: [
      'src/router/index.js',
      'src/App.vue',
      'src/views/WeatherHomeView.vue',
      'src/views/WeatherDetailView.vue',
      'src/views/WeatherAboutView.vue',
      'src/views/NotFoundView.vue',
      'src/views/WeatherCompareView.vue (추가 view ①)',
      'src/views/SupportView.vue (추가 view ②)',
      'src/views/QnaView.vue (추가 view ③)',
    ],
    demo: 'router',
    troubles: [
      {
        q: '도시 상세에서 "다른 도시 보기" 를 눌렀는데 주소만 바뀌고 화면 내용이 그대로였다.',
        a: '같은 컴포넌트(WeatherDetailView)를 재사용하는 이동이라 Vue 가 컴포넌트를 새로 만들지 않았고, 그래서 onMounted 가 다시 실행되지 않았다. route.params.cityId 를 watch 해서 값이 바뀔 때도 데이터를 다시 불러오도록 고쳤다.',
      },
      {
        q: '페이지를 옮겨도 스크롤이 중간에 그대로 남아 있었다.',
        a: 'SPA 는 화면만 갈아끼우기 때문에 브라우저가 스크롤을 초기화해 주지 않는다. createRouter 의 scrollBehavior 에서 { top: 0 } 을 돌려주고, 뒤로 가기(savedPosition)일 때만 원래 위치를 살리도록 했다.',
      },
      {
        q: 'vue-router 가 next() 콜백이 deprecated 라고 경고를 띄웠다.',
        a: '강의에서는 beforeEach((to, from, next) => { ... next() }) 로 배웠는데, vue-router 5 부터는 통과시킬 때 아무것도 반환하지 않는 방식으로 바뀌었다. 콘솔 경고의 링크를 따라가 확인하고 next() 를 뺐다.',
      },
    ],
  },
  {
    id: 'ho-5',
    no: '과제 ⑤',
    title: 'Weather Store',
    chapter: 'Ch.7 Hands on',
    day: '4일차 · 8/21',
    icon: 'pi pi-database',
    summary: '컴포넌트 계층을 벗어나는 값을 Pinia 전역 저장소로 옮긴다.',
    requirements: [
      'configStore — state: unit / getters: unitSymbol / actions: toggleUnit',
      'UnitToggler.vue 를 만들어 Navigation Bar 옆에 배치',
      '메인과 상세 양쪽의 기온 표시에 단위 설정 적용',
      '★ 본인만의 추가 Store 를 작성하거나 configStore 에 state·getter·action 추가',
    ],
    files: [
      'src/stores/configStore.js (필수 + theme 확장)',
      'src/stores/favoriteStore.js (추가 Store ① · localStorage)',
      'src/stores/weatherStore.js (추가 Store ② · 실시간 날씨 캐시)',
      'src/stores/climateStore.js (추가 Store ③ · 기후 통계 캐시)',
      'src/components/site/UnitToggler.vue',
      'src/components/site/ThemeToggler.vue',
    ],
    demo: 'store',
    troubles: [
      {
        q: '℉ 로 바꿨더니 연교차가 82도로 나왔다.',
        a: '온도 "값" 과 온도 "차이" 는 변환 공식이 다르다. 값은 ×9/5+32 지만 차이는 ×9/5 만 해야 한다. (10℃ 차이는 18℉ 차이지 50℉ 차이가 아니다) configStore 에 convertTemp 와 별도로 convertDelta 를 만들어 나눴다.',
      },
    ],
  },
  {
    id: 'ho-6',
    no: '과제 ⑥',
    title: 'Weather Axios',
    chapter: 'Ch.8 Hands on',
    day: '4일차 · 8/21',
    icon: 'pi pi-cloud-download',
    summary: '하드코딩 데이터를 실제 백엔드 데이터로 갈아끼운다. API 는 네 개를 붙였다.',
    requirements: [
      'axios 설치 + OpenWeatherMap 가입 및 Key 발급',
      'OpenWeatherMap API 로 실제 날씨 데이터를 가져와 적용',
      'OpenWeatherMap 의 다른 API 를 추가하여 기능 확장',
      '기타 외부 API 를 추가하여 기능 확장',
    ],
    files: ['src/api/weatherApi.js', 'src/api/climateApi.js'],
    apis: [
      {
        name: 'OpenWeatherMap · Current Weather',
        path: '/data/2.5/weather',
        use: '지금 이 도시의 기온 · 체감 · 습도 · 풍속',
      },
      {
        name: 'OpenWeatherMap · 5 day / 3 hour Forecast',
        path: '/data/2.5/forecast',
        use: '5일 예보 + DatePicker 로 고른 날의 3시간 흐름',
      },
      {
        name: 'OpenWeatherMap · Air Pollution',
        path: '/data/2.5/air_pollution',
        use: 'AQI 등급과 PM2.5 · PM10 · O₃ · NO₂ 농도',
      },
      {
        name: 'Open-Meteo · Historical Weather Archive',
        path: '/v1/archive',
        use: '2022~2024 일별 기록(ERA5 재분석)으로 월별 평균과 연교차, 쾌적일수를 계산',
      },
    ],
    demo: 'axios',
    troubles: [
      {
        q: '홈 화면에서 여섯 도시를 한꺼번에 불렀는데 한 도시도 안 채워졌다.',
        a: 'axios.spread(콜백) 은 배열 하나를 받아서 콜백의 인자들로 펼쳐주는 함수를 돌려준다. 그런데 axios.spread(cb)(...results) 처럼 이미 펼쳐서 넘기는 바람에 콜백이 배열 대신 첫 원소 하나만 받았다. (results) 로 통째로 넘기니 해결됐다.',
      },
      {
        q: 'Open-Meteo 에 여섯 도시를 동시에 요청했더니 한 건이 429(Too Many Requests)로 떨어졌다.',
        a: 'curl 로 6개를 동시에 쏴 보니 실제로 하나가 429 를 받았다. climateStore.loadMany 를 for...of + await 로 바꿔 한 번에 하나씩 부르게 했다. 여섯 도시가 다 차는 데 잠깐 걸리는 대신 실패하지 않는다.',
      },
    ],
  },
  {
    id: 'ho-7',
    no: '과제 ⑦',
    title: 'Weather UI Library',
    chapter: 'Ch.9 Hands on',
    day: '4일차 · 8/21',
    icon: 'pi pi-th-large',
    summary: '외부 UI Library 를 하나 골라 적용한다.',
    requirements: [
      '외부 UI Library 를 하나 선정',
      '3일차 과제에 자유롭게 적용',
      '★ 예뻐서가 아니라 그 안의 기능 때문에 쓴다 (Ch.9 §23)',
    ],
    files: ['src/main.js', 'src/theme/skalaWeatherPreset.js'],
    library: {
      picked: 'PrimeVue 4.5.5',
      why: '강의자료 비교표에서 방대한 컴포넌트 수와 강력한 커스텀 기능으로 소개된 라이브러리. 이 사이트는 그래프가 핵심이라 Chart 컴포넌트가 들어 있는 게 결정적이었다. 테마를 프리셋으로 통째로 갈아끼울 수 있어서 apple.com 색으로 맞추기도 쉬웠다.',
      components: [
        {
          name: 'Chart',
          where: '도시 상세 · 도시 비교',
          reason:
            '축 눈금을 알아서 잡아 주고, 마우스를 올리면 값이 뜬다. 화면 크기 대응까지 들어 있어서 직접 만들면 이것만 며칠.',
        },
        {
          name: 'DatePicker',
          where: '5일 예보',
          reason:
            '수업에서 교수님이 직접 드신 예다. 특정한 날짜의 날씨를 보고 싶다면 DatePicker. 최소/최대 날짜 제한이 props 하나로 끝난다.',
        },
        {
          name: 'DataTable + Column',
          where: '도시 비교 전체 사양',
          reason: '열 제목을 누르면 정렬된다. 정렬 상태와 화살표 표시를 직접 관리하지 않아도 된다.',
        },
        {
          name: 'Accordion',
          where: '고객 지원 · Q&A 노트',
          reason:
            '펼침/접힘 상태와 키보드 이동, aria-expanded 까지 처리된다. lazy 옵션으로 안 펼친 패널은 아예 렌더링하지 않는다.',
        },
        {
          name: 'Tabs',
          where: '도시 상세 기온/강수 전환',
          reason: '방향키로도 탭이 넘어가고 role="tablist" 가 붙는다.',
        },
        {
          name: 'SelectButton',
          where: '온도 단위(℃/℉) 토글',
          reason: '두 버튼 중 하나만 켜지는 라디오 그룹. 선택 상태 표시와 키보드 이동 포함.',
        },
        {
          name: 'Select',
          where: '비교 정렬 기준 · Q&A 필터',
          reason: '바깥을 클릭하면 닫히고, 키보드로도 고를 수 있다.',
        },
        {
          name: 'IconField + InputIcon + InputText',
          where: '홈 · 고객 지원 · Q&A 검색창',
          reason: '입력창 안에 아이콘을 넣는 배치와 지우기 버튼.',
        },
        {
          name: 'Drawer',
          where: '좁은 화면 메뉴',
          reason: 'ESC 나 바깥 클릭으로 닫힌다. 열려 있는 동안 포커스가 안쪽에 갇힌다(focus trap).',
        },
        {
          name: 'Knob',
          where: '대기질 AQI 게이지',
          reason: '원형 게이지. readonly 로 두면 표시 전용이 된다.',
        },
        {
          name: 'Toast + ConfirmDialog',
          where: '관심 도시 등록 · Q&A 초기화',
          reason: '알림과 확인창을 전역 서비스로 부른다. 화면마다 만들 필요가 없다.',
        },
        {
          name: 'Skeleton',
          where: '데이터 로딩 중',
          reason: '로딩 중에 화면이 덜컹거리지 않도록 자리를 미리 잡아준다.',
        },
        {
          name: 'Breadcrumb · Tag · Message · ProgressBar · Timeline',
          where: '전역',
          reason:
            '다섯 개 다 한두 군데씩만 썼다. 경로 표시, 상태 배지, 경고 문구, 진행률, 학습 흐름 순이다.',
        },
      ],
    },
    troubles: [
      {
        q: 'PrimeVue 를 설치했더니 화면 오른쪽 아래에 Invalid PrimeUI License 라는 빨간 배지가 떴다.',
        a: 'npm install primevue 로 받은 최신 버전이 5.x 였는데, 5 부터 상용 라이선스가 필요하다. npm view primevue versions 로 확인해서 MIT 인 마지막 버전(4.5.5)과 @primevue/themes@4.5.4 로 내려서 설치했다. 컴포넌트 API 는 강의에서 본 v4 그대로였다.',
      },
    ],
  },
  {
    id: 'ho-8',
    no: '과제 ⑧',
    title: 'Weather Deployment',
    chapter: 'Ch.10 Hands on',
    day: '4일차 · 8/21',
    icon: 'pi pi-server',
    summary: '소스 품질을 점검하고 키를 감춘 뒤 정적 파일로 빌드해 올린다.',
    requirements: [
      'ESLint 로 점검하여 제출 과제의 Error 를 없앤다',
      'API 키는 환경 변수로 조정하고 Git 에 업로드되지 않도록 한다',
      'Project 를 Build 한다',
      'Build 된 정적 파일들을 본인의 서버에 Hosting 한 후 확인한다',
    ],
    files: [
      'eslint.config.js (커스텀 규칙 · eqeqeq 추가)',
      '.env.example / .env.local / .env.staging / .env.production',
      '.gitignore (.env 계열 제외 규칙)',
      'vite.config.js (server.port / build.outDir)',
      'package.json (build:staging / build:production)',
    ],
    demo: 'deploy',
    troubles: [],
  },
]

/** 고객 지원 화면 상단의 "빠른 답변". apple.com 지원의 인기 주제 자리 */
export const quickHelp = [
  {
    q: '기온 숫자가 안 보이고 실시간 정보 없음 이라고 나옵니다.',
    a: 'OpenWeatherMap API 키가 없거나 아직 활성화되지 않은 경우입니다. 프로젝트 루트의 .env.local 에 VITE_OPENWEATHER_KEY 를 넣고 개발 서버를 다시 켜 주세요. 새로 발급받은 키는 활성화까지 10분에서 2시간쯤 걸립니다.',
  },
  {
    q: '그래프는 나오는데 실시간 날씨만 안 나옵니다.',
    a: '그래프와 실시간 날씨는 서로 다른 API 에서 받아옵니다. 그래프 쪽은 Open-Meteo 라 API 키가 없어도 그려지고, 실시간 날씨 쪽인 OpenWeatherMap 만 키를 씁니다. 그래서 한쪽만 비어 있을 수 있습니다.',
  },
  {
    q: '관심 도시가 사라졌습니다.',
    a: '관심 도시는 브라우저의 localStorage 에 저장됩니다. 시크릿 창을 쓰거나 브라우저 저장 데이터를 지우면 함께 사라집니다.',
  },
]
