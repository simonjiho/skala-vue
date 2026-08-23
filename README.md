# Skala Weather

SKALA Full-stack Engineering · Frontend Framework(Vue.js) 최종 과제

여섯 도시(서울 · 뉴욕 · 파리 · 두바이 · 시드니 · 레이캬비크)를 **기후 중심**으로 소개하는 SPA.
"지금 몇 도"가 아니라 **그 도시가 1년을 어떻게 보내는가**를 보여주는 것이 목표.

---

> ## ⚠️ 제출 전 체크 — 이 블록은 지우고 제출하세요
>
> 아래 항목에 **`✍️ 직접 작성`** 표시가 붙은 곳은 비워 두었습니다.
> 강의 마지막 시간에 교수님이 하신 말씀 때문입니다.
>
> > "제가 좀 실망스러운 건 README 파일조차 AI로 뽑아버리는 경우가 너무 많다는 것.
> > 그러면 거기 다 나옵니다. '내가 하나도 안 알려줬는데 이걸 썼네?' 하는 느낌이 있거든요."
>
> 표·명령어·파일 경로처럼 **코드를 보면 확인되는 사실**은 미리 채워 두었습니다.
> 반면 "왜 이렇게 했는가 / 무엇을 배웠는가 / 어디서 막혔는가"는 **본인 문장으로** 써야 합니다.
>
> - [ ] `✍️ 직접 작성` 표시된 4곳을 본인 문장으로 채웠다
> - [ ] `.env.local` 의 `VITE_OPENWEATHER_KEY` 를 **본인이 발급받은 키**로 바꿨다
> - [ ] `src/data/qnaData.js` 의 예시 2건을 본인 Q&A 로 교체했다
> - [ ] `src/data/handsOnData.js` 의 `mine` 항목을 채웠다
> - [ ] `npm run lint` 가 **Error 0** 인 것을 확인했다
> - [ ] `npm run build` → `npm run preview` 로 빌드 결과를 확인했다
> - [ ] 배포 URL 을 아래 "배포" 항목에 적었다
> - [ ] 이 경고 블록을 지웠다

---

## 1. 실행 방법

```bash
npm install
cp .env.example .env.local      # 그리고 VITE_OPENWEATHER_KEY 를 본인 키로 채운다
npm run dev                     # http://localhost:3000
```

| 명령                       | 하는 일                                      |
| -------------------------- | -------------------------------------------- |
| `npm run dev`              | 개발 서버 (Vite, 포트 3000)                  |
| `npm run lint`             | oxlint → eslint 순차 실행                    |
| `npm run format`           | Prettier 일괄 정렬                           |
| `npm run build`            | 정적 파일 빌드 → `dist/`                     |
| `npm run build:staging`    | `--mode staging` · `.env.staging` 로드       |
| `npm run build:production` | `--mode production` · `.env.production` 로드 |
| `npm run preview`          | 빌드된 정적 파일로 서버 기동                 |

### 환경 변수

`.env.example` 이 양식입니다. 실제 값은 `.env.local` 에 넣고, 이 파일은 `.gitignore` 로 제외됩니다.

| 키                      | 용도                                      |
| ----------------------- | ----------------------------------------- |
| `VITE_OPENWEATHER_KEY`  | OpenWeatherMap API 키 (**필수**)          |
| `VITE_OPENWEATHER_BASE` | `https://api.openweathermap.org/data/2.5` |
| `VITE_OPENMETEO_BASE`   | `https://archive-api.open-meteo.com/v1`   |
| `VITE_APP_MODE`         | 화면 하단 푸터에 표시되는 빌드 모드       |

> Vite 는 `VITE_` 로 시작하는 변수만 클라이언트 코드에 노출합니다.
> `VITE_` 가 붙은 값은 빌드 결과물에 그대로 들어갑니다.
> `.env` 로 가릴 수 있는 건 Git 저장소까지고, 브라우저 개발자 도구에서는 그냥 보입니다.

---

## 2. 화면 구성

| 경로               | View                 | 내용                                                                           |
| ------------------ | -------------------- | ------------------------------------------------------------------------------ |
| `/`                | `WeatherHomeView`    | 도시 라인업 · 검색 · 도시 타일 · 관심 도시                                     |
| `/city/:cityId`    | `WeatherDetailView`  | 도시 하나의 기후 벤치마크 · 월별 그래프 · 랜드마크 · 예보 · 대기질 · 기술 사양 |
| `/compare`         | `WeatherCompareView` | 여섯 도시 월평균 기온 겹쳐보기 · 지표별 정렬 · 전체 사양 표                    |
| `/about`           | `WeatherAboutView`   | 서비스 소개 · 데이터 출처와 한계 · 4일간의 학습 흐름                           |
| `/support`         | `SupportView`        | **과제 ①~⑧ 결과물** · 문법 실습 아카이브 · FAQ                                 |
| `/qna`             | `QnaView`            | 질문 · 받은 답변(출처 표시) · 내 정리                                          |
| `/:pathMatch(.*)*` | `NotFoundView`       | Catch-all                                                                      |

첫 화면(`WeatherHomeView`)만 정적 import 이고, 나머지는 전부 `() => import()` 지연 로딩입니다.

---

## 3. 폴더 구조

```
src/
├── main.js                     # Pinia · Router · PrimeVue 등록
├── App.vue                     # GlobalNav + <RouterView /> + SiteFooter
├── router/index.js             # 라우트 정의 · scrollBehavior · beforeEach
├── theme/skalaWeatherPreset.js # PrimeVue Aura 프리셋을 apple.com 색으로 재정의
│
├── api/                        # 통신 코드만 모아둔 곳
│   ├── weatherApi.js           #   OpenWeatherMap (현재 · 예보 · 대기질)
│   └── climateApi.js           #   Open-Meteo (과거 기록 → 월별 통계로 가공)
│
├── stores/                     # Pinia
│   ├── configStore.js          #   단위(℃/℉) + 테마(다크/라이트)      [과제 ⑤ 필수]
│   ├── favoriteStore.js        #   관심 도시 · localStorage            [추가 ①]
│   ├── weatherStore.js         #   실시간 날씨 캐시                     [추가 ②]
│   ├── climateStore.js         #   기후 통계 캐시 + 도시 간 순위        [추가 ③]
│   └── counter.js              #   (스캐폴딩 기본 · 그대로 둠)
│
├── data/                       # 화면이 읽는 정적 데이터
│   ├── cityData.js             #   도시 6종 좌표 · 소개 문구 · 랜드마크
│   ├── landmarkArt.js          #   랜드마크 18종 SVG 패스 (직접 그림)
│   ├── benchmarkScale.js       #   벤치마크 막대의 기준선
│   ├── handsOnData.js          #   과제 ①~⑧ 기록 (/support 가 읽음)
│   └── qnaData.js              #   Q&A 원본 (/qna 가 읽음)
│
├── components/
│   ├── Sample*.vue             # ⚠️ 1~3일차 문법 실습 원본 · 수정 없음
│   ├── practice_weather/       # ⚠️ 과제 ①②③ 원본 · 그대로 보존
│   ├── site/                   # 내비 · 푸터 · 토글 · 스크롤 등장 (전 페이지 공통)
│   └── weather/                # 날씨 부품 (타일 · 그래프 · 예보 · 대기질 · 랜드마크)
│
└── views/                      # 페이지 7종
```

> `components/Sample*.vue` 와 `components/practice_weather/` 는 **제출 시점의 모습 그대로** 두었습니다.
> 과제 ④ 이후로는 `views/` 와 `components/weather/` 에 새 화면을 따로 만들었고,
> 원본은 `/support` 페이지에서 **실제로 동작하는 상태로** 볼 수 있게 걸어 두었습니다.
> (단 하나, `SampleVModel.vue` 는 `</template>` 바깥에 코드가 새어 나가 있어 빌드가 깨져서
> 그 두 줄을 `<template>` 안으로 되돌렸습니다.)

---

## 4. 과제별 구현 대응표

`/support` 페이지에 같은 내용이 **동작하는 결과물과 함께** 정리되어 있습니다.

| 과제                  | 강의자료       | 구현 위치                                         |
| --------------------- | -------------- | ------------------------------------------------- |
| ① Weather Mockup      | Ch.4 Hands on  | `components/practice_weather/WeatherMockup.vue`   |
| ② Weather Composition | Ch.4 Hands on  | `components/practice_weather/WeatherParent.vue`   |
| ③ Weather Component   | Ch.5 Hands on  | `components/practice_weather/` 4종                |
| ④ Weather Router      | Ch.6 Hands on  | `router/index.js` · `App.vue` · `views/` 7종      |
| ⑤ Weather Store       | Ch.7 Hands on  | `stores/` 4종 · `components/site/UnitToggler.vue` |
| ⑥ Weather Axios       | Ch.8 Hands on  | `api/weatherApi.js` · `api/climateApi.js`         |
| ⑦ Weather UI Library  | Ch.9 Hands on  | `main.js` · `theme/skalaWeatherPreset.js`         |
| ⑧ Weather Deployment  | Ch.10 Hands on | `eslint.config.js` · `.env.*` · `vite.config.js`  |

### 요구사항 중 ★ 표시된 것들

| 요구사항                          | 이 프로젝트에서                                                                         |
| --------------------------------- | --------------------------------------------------------------------------------------- |
| ★ 본인의 추가 view                | `/compare` · `/support` · `/qna` 3개                                                    |
| ★ 본인만의 추가 Store             | `favoriteStore` · `weatherStore` · `climateStore` 3개 (+ `configStore` 에 `theme` 확장) |
| ★ OpenWeatherMap 의 다른 API 추가 | 5일/3시간 예보 · 대기 오염도                                                            |
| ★ 기타 외부 API 추가              | Open-Meteo Historical Weather Archive                                                   |
| ★ UI Library 를 "기능" 중심으로   | 아래 6번                                                                                |
| ★ ESLint Error 0                  | `npm run lint` → **0 errors** (warning 4건은 실습 원본 파일)                            |
| ★ API 키 환경변수화               | `.env.local` + `.gitignore`                                                             |

---

## 5. 붙인 API 4종

| API                               | 엔드포인트                | 화면에서 쓰이는 곳                   |
| --------------------------------- | ------------------------- | ------------------------------------ |
| OpenWeatherMap · Current Weather  | `/data/2.5/weather`       | 홈 타일 · 상세 히어로의 현재 기온    |
| OpenWeatherMap · 5day/3h Forecast | `/data/2.5/forecast`      | 상세 페이지 5일 예보 + DatePicker    |
| OpenWeatherMap · Air Pollution    | `/data/2.5/air_pollution` | 상세 페이지 대기질 게이지            |
| Open-Meteo · Historical Archive   | `/v1/archive`             | **모든 기후 그래프와 벤치마크 숫자** |

Axios 는 `axios.create({ baseURL })` 로 인스턴스를 만들어 두고, 요청 인터셉터에서 `appid` · `units` · `lang` 을 붙입니다.
응답 인터셉터는 4xx·5xx 를 사람이 읽을 수 있는 문장으로 바꿉니다.

### 데이터의 한계 (직접 검증한 내용)

Open-Meteo 의 과거 자료는 **ERA5 재분석(reanalysis) 격자값**입니다.
관측소에서 잰 값이 아니어서, 여섯 도시를 공식 평년값과 대조해 봤습니다.

| 도시       | 계산된 연 강수량 | 공식 평년값 | 배율      | 연평균 기온(계산) |
| ---------- | ---------------- | ----------- | --------- | ----------------- |
| 서울       | 1,582mm          | 1,418mm     | 1.12×     | 12.1℃             |
| 뉴욕       | 1,399mm          | 1,268mm     | 1.10×     | 12.8℃             |
| 파리       | 938mm            | 637mm       | 1.47×     | 12.7℃             |
| 두바이     | 147mm            | 97mm        | 1.52×     | 28.1℃             |
| 시드니     | 1,177mm          | 1,149mm     | 1.02×     | 17.5℃             |
| 레이캬비크 | 1,647mm          | 798mm       | **2.06×** | 4.4℃              |

**기온은 잘 맞습니다.** 강수량은 배율이 도시마다 제각각이고, 레이캬비크는 두 배가 넘습니다.
그래서 연교차 · 쾌적일수 · 폭염일수 · 결빙일수처럼 기온에서 뽑은 지표를 화면 앞쪽에 두었습니다.
강수량은 참고값으로만 씁니다. 같은 내용을 `/about` 페이지에도 적었습니다.

---

## 6. UI Library — PrimeVue 4.5.5

`npm install primevue` 로 받으면 **5.x** 가 설치되는데, 5부터는 상용 라이선스가 필요해서
화면에 "Invalid PrimeUI License" 배지가 뜹니다. MIT 인 마지막 버전으로 내려서 씁니다.

```bash
npm install primevue@4.5.5 @primevue/themes@4.5.4 primeicons chart.js
```

Ch.9 §23 — **"예뻐서가 아니라 그 안에 쓰이는 기능들 때문에 쓴다"** 기준으로 고른 컴포넌트:

| 컴포넌트                                                                               | 쓰인 곳          | 직접 만들면 해야 하는 일                  |
| -------------------------------------------------------------------------------------- | ---------------- | ----------------------------------------- |
| `Chart`                                                                                | 도시 상세 · 비교 | 축 눈금 계산과 툴팁 처리                  |
| `DatePicker`                                                                           | 5일 예보         | 달력 렌더링, min/max 제한, 키보드 이동    |
| `DataTable` + `Column`                                                                 | 비교 전체 사양   | 정렬 상태 관리, 정렬 화살표               |
| `Accordion`                                                                            | 고객 지원 · Q&A  | 펼침 상태, `aria-expanded`, `lazy` 렌더링 |
| `Tabs`                                                                                 | 기온/강수 전환   | `role="tablist"`, 방향키 이동             |
| `SelectButton`                                                                         | ℃/℉ 토글         | 라디오 그룹 동작, 선택 표시               |
| `Drawer`                                                                               | 모바일 메뉴      | 포커스 가두기, ESC 와 바깥 클릭으로 닫기  |
| `Knob`                                                                                 | 대기질 AQI       | 원형 게이지 SVG 계산                      |
| `Toast` / `ConfirmDialog`                                                              | 관심 도시 등록   | 전역 알림 큐, 스택 관리                   |
| `Skeleton`                                                                             | 로딩 중          | 로딩 시 레이아웃 흔들림 방지              |
| `IconField` / `Select` / `Breadcrumb` / `Tag` / `Message` / `ProgressBar` / `Timeline` | 전역             | —                                         |

테마는 그대로 쓰지 않고 `theme/skalaWeatherPreset.js` 에서 `definePreset(Aura, {...})` 로
primary 색과 surface 색을 프로젝트 색으로 갈아끼웠습니다.

---

## 7. 수업 범위와 이 코드의 관계

강의정리 4일치(`강의정리_260818` ~ `260821`)와 이 저장소를 실제로 대조해 정리한 표입니다.
근거가 되는 강의 섹션 번호를 함께 답니다.

> **⚠️ 화면 스타일(CSS)은 AI로 구성했습니다.**
> `src/assets/apple.css` 의 디자인 토큰 · 다크 모드 · 레이아웃 · 타이포 스케일,
> 각 컴포넌트의 `<style scoped>`, PrimeVue 테마 프리셋(`src/theme/skalaWeatherPreset.js`)이
> 여기에 해당합니다. 교수님이 허용하신 범위라 아래 표에서는 빼고
> **Vue / JavaScript 로직**만 다룹니다.

### 7-1. 배우지는 않았지만, 배운 것에서 뻗어나간 것

| 항목                                  | 수업에서 어디까지 나왔나                                                                                       | 여기서 어떻게 늘렸나                                                                               |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| **PrimeVue**                          | UI 라이브러리 비교표(Day4 §21)에 이름과 특징까지. 실제 적용 실습(§22)은 **Element Plus**                       | `app.use(라이브러리)` 패턴이 같아서 갈아끼움. 24종 컴포넌트 사용                                   |
| **라우트 지연 로딩** `() => import()` | `.lazy` 수식어를 설명하며 _"lazy loading — 처음에 다 불러오면 힘드니까 뒤로 미룸"_ 이라고 **개념만**(Day2 §27) | Router 설정(Day3 §30)의 `component` 자리에 객체 대신 함수를 넣음. 빌드하면 화면별 js 청크로 쪼개짐 |
| **`watch` 에 getter 함수 넘기기**     | `deep`(Day2 §37), multi-source(§36) 케이스까지                                                                 | `() => route.params.cityId` 처럼 감시 대상을 함수로 지정 (`WeatherDetailView.vue`)                 |
| **`error.friendlyMessage`**           | 응답 인터셉터로 "에러 공통 처리"(Day4 §18)                                                                     | 에러 객체에 필드를 직접 붙여, 화면은 이것 하나만 보게 만듦 (`api/weatherApi.js`)                   |
| **Toast / ConfirmDialog 서비스**      | "토스트"라는 용어만 등장                                                                                       | `app.use(ToastService)` + `useToast()` 플러그인 패턴 (`main.js`, `WeatherDetailView.vue`)          |
| **`toLocaleString()`**                | 기타 빌트인 객체(Day1 §13)                                                                                     | 강수량 · 일수 천 단위 콤마                                                                         |

### 7-2. 배우지 않았고 새로 쓴 것

| 항목                                   | 왜 필요했나                                                                                                                                                  | 위치                                                        |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| **Chart.js** (PrimeVue Chart)          | 강의에 그래프가 없음. 월 평균 최저~최고를 막대로, 평균을 선으로 **겹쳐** 그리고, 비교 화면은 6개 도시 라인을 한 축에 올림. ℃/℉ 전환이 그래프까지 따라감      | `components/weather/ClimateChart.vue`, `CompareChart.vue`   |
| **`IntersectionObserver`**             | Day1 의 "브라우저 API 3종"은 **타이머 / 스토리지 / fetch** 였고 관측 API 는 없었음. 애니메이션 라이브러리 없이 스크롤 등장 효과를 만들기 위해 사용           | `components/site/RevealSection.vue`                         |
| **SVG `<path>` 실루엣 데이터**         | 랜드마크 사진을 외부에서 불러오면 네트워크가 끊길 때 깨지고 저작권도 걸림. `viewBox="0 0 200 260"` 좌표계로 18개 도형을 데이터로 정의하고 `v-for` 로 찍어냄  | `data/landmarkArt.js`, `components/weather/LandmarkArt.vue` |
| **`router.scrollBehavior`**            | Router 설정 3단계(Day3 §30)에 없는 옵션. SPA 는 화면만 갈아끼워서 스크롤 위치가 그대로 남는 문제 대응                                                        | `router/index.js`                                           |
| **Open-Meteo Archive API + 통계 계산** | 강의는 OpenWeatherMap 만 다뤘고, 무료 요금제는 **과거 기록을 주지 않음**. 일별 1,096일치를 월별로 묶어서 연교차 · 쾌적일수 · 폭염일수 · 결빙일수를 직접 계산 | `api/climateApi.js`                                         |
| **`watch` 의 `flush` 옵션**            | Day2 의 watch 5개 케이스에 없음. 콜백이 즉시 실행되지 않는 이유를 확인하는 과정에서 사용                                                                     | Q&A 노트 `qna-005`                                          |
| **PrimeVue `Popover` 도시 전환기**     | 서브내비의 도시 이름이 현재 도시로 가는 링크라 아무 일도 하지 않았음. 상세 화면에서 바로 다른 도시로 건너뛰도록 교체                                         | `WeatherDetailView.vue`                                     |

### 7-3. ⚠️ 강의와 문법이 다른 곳 — Navigation Guard

강의(Day3 §37)는 `next()` 콜백 방식입니다.

```javascript
router.beforeEach((to, from, next) => { ... next() })   // 강의
```

그런데 이 프로젝트가 쓰는 **vue-router 5 에서는 이 방식에 경고가 뜹니다.**
그래서 "통과시킬 때는 아무것도 반환하지 않는다"는 현재 방식으로 바꿨습니다.

```javascript
router.beforeEach((to) => { document.title = ... })      // 이 저장소
```

이유는 `src/router/index.js` 주석에도 적어 두었습니다.

---

## 8. 내가 확장한 것

평소 apple.com 의 UI/UX 를 좋아해서, 그 구성을 참고해 프로젝트를 계획했습니다.
각 도시의 기후를 물리적인 제품처럼 소개하고, 서로 비교할 수 있는 사이트로 만들었습니다.

### 추가한 view 3개

| 경로       | 무엇을 하는가                                        |
| ---------- | ---------------------------------------------------- |
| `/compare` | 여섯 도시의 기후를 한 화면에서 비교                  |
| `/support` | 실습과 과제의 흐름, 그리고 실습 코드 아카이브        |
| `/qna`     | 수업과 실습을 진행하며 던진 질문과 그때 얻은 답 정리 |

### 추가한 Store 3개

강의에서 만든 `configStore` 말고 세 개를 더 뒀습니다. 셋 다 컴포넌트 한 곳에 두면
곤란한 값이라 전역으로 뺐습니다.

- **`favoriteStore`** — 관심 도시. 상단 내비의 하트 개수, 홈 화면 아래 목록, 도시 상세의
  관심 버튼, 비교 화면의 하트가 전부 같은 값을 봅니다. `localStorage` 에 저장해서 브라우저를
  껐다 켜도 남습니다.
- **`weatherStore`** — 실시간 날씨와 예보, 대기질. 홈에서 여섯 도시를 한 번에 부르는데,
  거기서 도시 상세로 들어가면 이미 받아 둔 값을 또 부를 이유가 없습니다. 도시별로 지금
  통신 중인지도 여기서 들고 있어서 화면마다 Skeleton 을 따로 띄웁니다.
- **`climateStore`** — Open-Meteo 통계. 상세에서 한 번 본 도시는 비교 화면에서 다시
  부르지 않습니다. 처음에 여섯 도시를 동시에 요청했다가 429 를 맞아서, 지금은 여기서
  한 번에 하나씩 순서대로 부릅니다.

### 추가한 API 2종

OpenWeatherMap 무료 요금제는 "지금" 과 "앞으로 5일" 만 줍니다. 과거 기록이 없습니다.
그런데 이 사이트에서 화면을 가장 많이 차지하는 것들이 전부 과거 기록에서 나옵니다.

그래서 Open-Meteo Archive 에서 2022~2024년 일별 기록 1,096일치를 따로 받아 왔습니다.
그 값으로 만든 화면은 이렇습니다.

| 계산한 값                                 | 쓰인 화면                              |
| ----------------------------------------- | -------------------------------------- |
| 월별 평균 최저 · 최고 · 평균 기온         | 도시 상세의 "열두 달의 모양" 그래프    |
| 최난월 평균 − 최한월 평균 (연교차)        | 홈 화면 대표 수치, 비교 화면 정렬 기준 |
| 쾌적일수 · 폭염일수 · 결빙일수 · 강수일수 | 도시 상세의 벤치마크 막대              |
| 여섯 도시의 월평균 기온을 겹친 값         | 비교 화면의 라인 차트                  |

OpenWeatherMap 쪽은 도시 상세 위쪽의 현재 기온과 5일 예보, 대기질에 씁니다.
두 API 가 화면에서 맡는 구역이 아예 다릅니다.

### 랜드마크 SVG 18종

도시마다 랜드마크 세 개씩 모두 18개를 SVG 패스로 두고 `v-for` 로 찍어냅니다.
좌표는 AI 에게 시켜서 만들었습니다.

---

## 9. 배포

| 항목        | 값                                     |
| ----------- | -------------------------------------- |
| GitHub 소스 | https://github.com/simonjiho/skala-vue |
| 배포 URL    | https://simonjiho.github.io/skala-vue/ |
| 호스팅      | GitHub Pages                           |

배포 순서:

```bash
npm run lint      # Error 0 확인
npm run build     # dist/ 생성
npm run preview   # 빌드 결과를 먼저 눈으로 확인
```

> `dist/` 를 그대로 정적 호스팅에 올리면 됩니다.
> 다만 GitHub Pages 에는 환경 변수를 넣는 칸이 없습니다. `VITE_` 로 시작하는 값은
> 빌드할 때 번들 안에 그대로 박히기 때문에, 빌드한 PC 의 `.env.local` 에 키가 있으면
> 그 키가 공개된 JS 파일에 실려 나갑니다.
> 키 없이 올리면 기후 그래프는 그대로 나오고(Open-Meteo 는 키가 필요 없습니다)
> 도시 상세 위쪽의 실시간 날씨만 안내 문구로 바뀝니다.

## 참고

- 데이터: [OpenWeatherMap](https://openweathermap.org/api) · [Open-Meteo](https://open-meteo.com/en/docs/historical-weather-api)
- UI: [PrimeVue 4](https://v4.primevue.org/)
