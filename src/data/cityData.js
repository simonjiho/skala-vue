/*  cityData.js — 도시 카탈로그 (정적 메타데이터)
 *
 *  ⚠️ 기후 "수치"는 여기에 하드코딩하지 않습니다. 전부 API 에서 받아옵니다
 *     (Open-Meteo 과거 기록 + OpenWeatherMap 실시간).
 *     좌표와 소개 문구, 랜드마크처럼 API 에 없는 것만 여기에 둡니다.
 *
 *  ⚠️ 소개 문구에 숫자를 적을 때는 Open-Meteo 로 직접 계산한 값을 씁니다.
 *     climateApi.js 와 같은 기준입니다. (2022-01-01 ~ 2024-12-31 일별 기록 · ERA5 재분석)
 */

export const cities = [
  {
    id: 'seoul',
    name: '서울',
    nameEn: 'Seoul',
    country: '대한민국',
    query: 'Seoul', // OpenWeatherMap 의 q 파라미터
    lat: 37.5665,
    lon: 126.978,
    tz: '한국 표준시 (UTC+9)',
    tagline: '영하 3도에서\n영상 26도까지.',
    subline: '1월 평균 영하 3.1도, 8월 평균 25.6도. 한 해 동안 기온이 28.7도를 오르내립니다.',
    climateType: '온대 대륙성 기후 · Köppen Dwa',
    accent: '#ff6b35',
    hero: { from: '#0b1e3d', via: '#1f4b8f', to: '#ff8a4c', ink: 'dark' },
    signatureStat: 'annualRange',
    signatureNote: '여섯 도시 가운데 한 해 기온 폭이 가장 넓습니다.',
    bestMonths: '4월 중순~5월 초, 9월 말~10월',
    watchOut: '6월 말~7월 장마 · 8월 열대야 · 1월 한파',
    landmarks: [
      {
        id: 'namsan',
        name: 'N서울타워',
        art: 'seoulTower',
        desc: '남산 정상(해발 243m)에 세운 236m 탑. 1980년부터 전망대를 일반에 열었고, 지금도 도심에서 가장 멀리까지 내다보이는 자리입니다.',
      },
      {
        id: 'gyeongbok',
        name: '경복궁 근정전',
        art: 'gyeongbokgung',
        desc: '1395년에 세운 조선의 정궁. 근정전은 임금이 하례를 받고 사신을 맞던 자리라, 지붕을 두 겹으로 올리고 월대를 두 단으로 쌓아 궁 안에서 가장 높게 지었습니다.',
      },
      {
        id: 'lotte',
        name: '롯데월드타워',
        art: 'lotteTower',
        desc: '555m, 123층. 국내에서 가장 높은 건물이고, 118층 전망대에서 한강 줄기와 북한산 능선이 함께 보입니다.',
      },
    ],
  },
  {
    id: 'newyork',
    name: '뉴욕',
    nameEn: 'New York',
    country: '미국',
    query: 'New York',
    lat: 40.7128,
    lon: -74.006,
    tz: '미 동부 표준시 (UTC-5)',
    tagline: '1월엔 1도,\n7월엔 25도.',
    subline:
      '대서양에 면해 있지만 겨울에는 내륙에서 내려오는 찬 공기가 이깁니다. 한 해 기온 폭이 24.1도. 대신 비는 어느 달에도 몰리지 않고 열두 달에 고르게 나뉩니다.',
    climateType: '습윤 대륙성 기후 · Köppen Dfa',
    accent: '#5e5ce6',
    hero: { from: '#101a33', via: '#2b3a67', to: '#7f86c8', ink: 'dark' },
    signatureStat: 'annualRange',
    signatureNote: '한 해 기온 폭이 서울 다음으로 넓습니다.',
    bestMonths: '5~6월, 9~10월',
    watchOut: '1~2월 한파와 폭설 · 7~8월 습한 더위',
    landmarks: [
      {
        id: 'liberty',
        name: '자유의 여신상',
        art: 'liberty',
        desc: '1886년 프랑스가 보낸 선물. 조각상만 46m, 받침대까지 재면 93m입니다. 구리 외피가 해풍에 산화하면서 지금의 청록색이 되었습니다.',
      },
      {
        id: 'empire',
        name: '엠파이어 스테이트 빌딩',
        art: 'empire',
        desc: '381m 아르데코 마천루. 착공에서 준공까지 1년 45일밖에 걸리지 않았고, 1931년부터 40년 동안 세계에서 가장 높은 건물이었습니다.',
      },
      {
        id: 'brooklyn',
        name: '브루클린 브리지',
        art: 'brooklynBridge',
        desc: '1883년 개통. 강철 케이블을 쓴 최초의 현수교로, 화강암 고딕 아치 두 개가 이스트강 위 486m 구간을 떠받칩니다.',
      },
    ],
  },
  {
    id: 'paris',
    name: '파리',
    nameEn: 'Paris',
    country: '프랑스',
    query: 'Paris',
    lat: 48.8566,
    lon: 2.3522,
    tz: '중앙유럽 시간 (UTC+1)',
    tagline: '겨울이\n얕은 도시.',
    subline:
      '서울보다 위도가 11도 높은데 1월 평균이 4.7도입니다. 대서양에서 들어오는 편서풍이 겨울 기온을 끌어올립니다. 한 해 폭은 16도로 좁고, 한낮이 33도를 넘는 날은 1년에 사흘뿐입니다.',
    climateType: '서안 해양성 기후 · Köppen Cfb',
    accent: '#0071e3',
    hero: { from: '#1b2a3a', via: '#42607d', to: '#c9d6e2', ink: 'dark' },
    signatureStat: 'comfortDays',
    signatureNote: '한 해 기온 폭이 서울의 절반가량입니다.',
    bestMonths: '5~6월, 9월',
    watchOut: '11~2월 흐린 날의 연속 · 1년에 148일 오는 비',
    landmarks: [
      {
        id: 'eiffel',
        name: '에펠탑',
        art: 'eiffel',
        desc: '1889년 만국박람회를 위해 세운 연철 탑. 준공 당시 312m였고 안테나가 붙은 지금은 330m입니다. 여름에는 철이 늘어나 꼭대기가 15cm쯤 올라갑니다.',
      },
      {
        id: 'arc',
        name: '개선문',
        art: 'arcDeTriomphe',
        desc: '나폴레옹이 명령해 1836년에 완성한 50m 아치. 샹젤리제를 포함한 열두 갈래 대로가 이 지점 하나에서 갈라집니다.',
      },
      {
        id: 'notredame',
        name: '노트르담 대성당',
        art: 'notreDame',
        desc: '1163년에 착공해 182년 만에 완성한 고딕 성당. 서쪽 두 탑이 69m입니다. 2019년 화재로 첨탑을 잃었고, 2024년 12월에 다시 문을 열었습니다.',
      },
    ],
  },
  {
    id: 'dubai',
    name: '두바이',
    nameEn: 'Dubai',
    country: '아랍에미리트',
    query: 'Dubai',
    lat: 25.2048,
    lon: 55.2708,
    tz: '걸프 표준시 (UTC+4)',
    tagline: '1년에 195일이\n한여름입니다.',
    subline:
      '5월부터 10월까지 여섯 달은 한낮 평균 최고가 35도를 넘고, 7·8월에는 41도에 닿습니다. 비 오는 날은 1년에 열하루뿐입니다.',
    climateType: '고온 사막 기후 · Köppen BWh',
    accent: '#ffa62b',
    hero: { from: '#3d1f04', via: '#b5651d', to: '#ffcb7a', ink: 'dark' },
    signatureStat: 'hotDays',
    signatureNote: '한낮이 33도를 넘는 날이 1년에 195일입니다.',
    bestMonths: '12~2월',
    watchOut: '6~9월 극한 더위 · 걸프만에서 올라오는 높은 습도',
    landmarks: [
      {
        id: 'burjkhalifa',
        name: '부르즈 할리파',
        art: 'burjKhalifa',
        desc: '828m, 163층. 2010년부터 지금까지 세계에서 가장 높은 건축물입니다. 무른 사막 지반을 견디려고 50m 깊이의 말뚝 192개를 박고 그 위에 올렸습니다.',
      },
      {
        id: 'burjalarab',
        name: '부르즈 알 아랍',
        art: 'burjAlArab',
        desc: '해안에서 280m 떨어진 인공 섬 위의 321m 호텔. 아랍 전통 범선 다우의 돛을 그대로 건물 형태로 삼았습니다.',
      },
      {
        id: 'palm',
        name: '팜 주메이라',
        art: 'palmJumeirah',
        desc: '바다를 메워 만든 야자수 모양 인공 섬. 줄기와 열여섯 갈래 잎, 이를 감싸는 초승달 방파제로 이루어져 있고, 두바이의 해안선을 78km 늘렸습니다.',
      },
    ],
  },
  {
    id: 'sydney',
    name: '시드니',
    nameEn: 'Sydney',
    country: '오스트레일리아',
    query: 'Sydney',
    lat: -33.8688,
    lon: 151.2093,
    tz: '호주 동부 표준시 (UTC+10)',
    tagline: '1월이 가장 덥고,\n6월이 가장 춥습니다.',
    subline:
      '남반구라 그래프의 봉우리와 골이 나머지 다섯 도시와 반대편에 있습니다. 한 해 폭은 10.5도로 여섯 도시 중 가장 좁고, 하루 평균이 15~25도인 날이 1년에 239일입니다.',
    climateType: '온난 습윤 기후 · Köppen Cfa',
    accent: '#34c759',
    hero: { from: '#04263a', via: '#0d6e8c', to: '#8fe3c8', ink: 'dark' },
    signatureStat: 'comfortDays',
    signatureNote: '하루 평균이 15~25도인 날이 여섯 도시 중 가장 많습니다.',
    bestMonths: '10~11월, 3~4월',
    watchOut: '1~2월 폭염 · 3월 전후 집중호우',
    landmarks: [
      {
        id: 'opera',
        name: '시드니 오페라 하우스',
        art: 'operaHouse',
        desc: '1973년 완공. 지붕을 덮은 세라믹 타일이 105만 6천 장인데, 윤이 나는 흰색과 무광 크림색을 섞어 써서 항구의 빛에 따라 색이 달라집니다.',
      },
      {
        id: 'harbour',
        name: '하버 브리지',
        art: 'harbourBridge',
        desc: '1932년 개통한 강철 아치교. 아치 하나가 503m를 건너뛰고 전체 길이는 1,149m입니다. 더운 날에는 강철이 늘어나 아치가 18cm까지 솟습니다.',
      },
      {
        id: 'bondi',
        name: '본다이 비치',
        art: 'bondiBeach',
        desc: '도심에서 7km 떨어진 1km 백사장. 1907년 세계 최초의 서프 라이프세이빙 클럽이 이 해변에서 시작됐습니다.',
      },
    ],
  },
  {
    id: 'reykjavik',
    name: '레이캬비크',
    nameEn: 'Reykjavik',
    country: '아이슬란드',
    query: 'Reykjavik',
    lat: 64.1466,
    lon: -21.9426,
    tz: '그리니치 표준시 (UTC+0)',
    tagline: '북위 64도.\n서울보다 따뜻한 겨울.',
    subline:
      '북대서양 해류 덕분에 1월 평균 기온이 서울보다 2.4도 높습니다. 북극권에서 위도로 2도 남짓 아래인데도 그렇습니다. 다만 여름도 서늘해서 하루 평균이 15도를 넘는 날은 1년에 하루도 없습니다.',
    climateType: '아북극 해양성 기후 · Köppen Cfc',
    accent: '#32ade6',
    hero: { from: '#04121f', via: '#123a52', to: '#6fd3e8', ink: 'dark' },
    signatureStat: 'frostDays',
    signatureNote: '결빙일수가 여섯 도시 가운데 가장 많습니다.',
    bestMonths: '6~8월 (백야), 9~3월 (오로라)',
    watchOut: '연중 강풍 · 12월 낮 길이 4시간 · 1년에 199일 오는 비',
    landmarks: [
      {
        id: 'hallgrim',
        name: '할그림스키르캬',
        art: 'hallgrimskirkja',
        desc: '74.5m 콘크리트 교회. 1945년에 착공해 41년 만인 1986년에 완성했습니다. 정면의 계단식 기둥은 용암이 식으며 굳은 주상절리를 본뜬 것입니다.',
      },
      {
        id: 'harpa',
        name: '하르파 콘서트홀',
        art: 'harpa',
        desc: '2011년에 문을 연 콘서트홀. 현무암 주상절리를 본뜬 유리 블록이 건물 전체를 덮고 있어, 시간과 날씨에 따라 반사되는 빛이 달라집니다.',
      },
      {
        id: 'aurora',
        name: '오로라',
        art: 'aurora',
        desc: '태양풍이 지구 자기장과 부딪히며 내는 빛. 9월부터 3월 사이, 구름이 걷힌 밤이면 도심 가로등 아래에서도 보입니다.',
      },
    ],
  },
]

/** id 로 도시 하나를 찾는다. 없으면 undefined 라서 NotFound 처리에 쓴다 */
export function findCity(cityId) {
  return cities.find((city) => city.id === cityId)
}
