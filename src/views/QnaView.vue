<script setup>
/*  QnaView.vue — 과제 ④ 요구사항 6 "본인의 추가 view" ③
 *
 *  수업에서 궁금했던 것을 모아 두는 노트입니다. 질문 하나에 받은 답변(answer)과
 *  그걸 듣고 이해한 것(myNote)을 위아래로 둡니다.
 *  질문 내용은 전부 src/data/qnaData.js 에 있고, 이 화면은 거르고 세기만 합니다.
 */
import { ref, computed } from 'vue'

import Accordion from 'primevue/accordion'
import AccordionPanel from 'primevue/accordionpanel'
import AccordionHeader from 'primevue/accordionheader'
import AccordionContent from 'primevue/accordioncontent'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import SelectButton from 'primevue/selectbutton'
import Tag from 'primevue/tag'
import Message from 'primevue/message'

import RevealSection from '@/components/site/RevealSection.vue'
import { qnaEntries, qnaCategories } from '@/data/qnaData'

const keyword = ref('')
const category = ref('전체')
const answerFilter = ref('all')

const answerOptions = [
  { label: '전체', value: 'all' },
  { label: '답변 있음', value: 'answered' },
  { label: '답변 대기', value: 'open' },
]

/** 세 가지 필터를 차례로 통과한 것만 남긴다 */
const filtered = computed(() => {
  const word = keyword.value.trim().toLowerCase()

  return qnaEntries.filter((entry) => {
    if (category.value !== '전체' && entry.category !== category.value) return false

    if (answerFilter.value === 'answered' && !entry.answer) return false
    if (answerFilter.value === 'open' && entry.answer) return false

    if (word === '') return true

    const haystack = [
      entry.question,
      entry.category,
      entry.myNote ?? '',
      entry.answer?.text ?? '',
      ...entry.tags,
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(word)
  })
})

/** 물어본 순서대로 읽히도록 날짜 오름차순 */
const sorted = computed(() => [...filtered.value].sort((a, b) => a.date.localeCompare(b.date)))

const stats = computed(() => ({
  total: qnaEntries.length,
  answered: qnaEntries.filter((entry) => entry.answer).length,
  open: qnaEntries.filter((entry) => !entry.answer).length,
  noted: qnaEntries.filter((entry) => entry.myNote).length,
}))

const sampleCount = computed(() => qnaEntries.filter((entry) => entry.isSample).length)

function resetFilters() {
  keyword.value = ''
  category.value = '전체'
  answerFilter.value = 'all'
}
</script>

<template>
  <!-- 1. 히어로 -->
  <section class="section section--tight qna__hero">
    <div class="wrap--narrow t-center">
      <p class="t-eyebrow">Q&amp;A 노트</p>
      <h1 class="t-display">물어본 것과<br />들은 대답.</h1>
      <p class="t-lead qna__lead">
        수업에서 막혔던 것을 질문 단위로 모았습니다. 한 질문마다 받은 답변을 위에 두고, 그 아래에
        제가 이해한 것을 적었습니다.
      </p>
    </div>
  </section>

  <!-- 2. 통계 -->
  <section class="section section--tight">
    <div class="wrap">
      <div class="qna__stats">
        <div class="qna__stat">
          <p class="qna__stat-num">{{ stats.total }}</p>
          <p class="t-caption">전체 질문</p>
        </div>
        <div class="qna__stat">
          <p class="qna__stat-num">{{ stats.answered }}</p>
          <p class="t-caption">답변 정리</p>
        </div>
        <div class="qna__stat">
          <p class="qna__stat-num">{{ stats.noted }}</p>
          <p class="t-caption">내 정리 완료</p>
        </div>
        <div class="qna__stat">
          <p class="qna__stat-num">{{ stats.open }}</p>
          <p class="t-caption">답변 대기</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. 필터 + 목록 -->
  <section class="section section--alt">
    <div class="wrap">
      <Message v-if="sampleCount > 0" severity="info" :closable="false" class="qna__notice">
        지금 보이는 {{ sampleCount }}건은 <strong>형식을 보여주는 예시</strong>입니다.
        <code>src/data/qnaData.js</code> 의 <code>qnaEntries</code> 배열에 본인 질문을 추가하고,
        예시 항목은 지우면 됩니다. 파일 맨 위에 채워 넣을 모양이 주석으로 적혀 있습니다.
      </Message>

      <div class="qna__filters">
        <IconField class="qna__search">
          <InputIcon class="pi pi-search" />
          <InputText
            v-model="keyword"
            placeholder="질문 · 답변 · 태그로 검색"
            fluid
            aria-label="Q&A 검색"
          />
          <InputIcon
            v-if="keyword"
            class="pi pi-times qna__search-clear"
            role="button"
            aria-label="검색어 지우기"
            @click="keyword = ''"
          />
        </IconField>

        <Select
          v-model="category"
          :options="qnaCategories"
          class="qna__select"
          aria-label="분류 선택"
        />

        <SelectButton
          v-model="answerFilter"
          :options="answerOptions"
          option-label="label"
          option-value="value"
          :allow-empty="false"
          size="small"
          aria-labelledby="답변 종류 필터"
        />
      </div>

      <p class="t-small qna__count">
        {{ sorted.length }}건 표시 중
        <button
          v-if="keyword || category !== '전체' || answerFilter !== 'all'"
          type="button"
          class="qna__reset"
          @click="resetFilters"
        >
          필터 초기화
        </button>
      </p>

      <Accordion :value="[]" multiple lazy class="qna__acc">
        <AccordionPanel v-for="entry in sorted" :key="entry.id" :value="entry.id">
          <AccordionHeader>
            <span class="qna__q-mark">Q</span>
            <span class="qna__q-text">{{ entry.question }}</span>
          </AccordionHeader>

          <AccordionContent>
            <div class="qna__meta">
              <span class="t-caption">{{ entry.date }}</span>
              <Tag v-if="entry.isSample" value="예시" severity="info" rounded />
              <span v-for="tag in entry.tags" :key="tag" class="qna__tag">#{{ tag }}</span>
            </div>

            <!-- 아직 못 물어본 질문은 answer 가 null 이라 칸을 그리지 않는다 -->
            <article v-if="entry.answer" class="qna__ans qna__ans--answer">
              <header class="qna__ans-head">
                <span class="qna__ans-badge">답변</span>
                <span class="t-caption">{{ entry.answer.source }}</span>
              </header>
              <p class="qna__ans-body">{{ entry.answer.text }}</p>
            </article>

            <!-- 내 정리 -->
            <article v-if="entry.myNote" class="qna__ans qna__ans--mine">
              <header class="qna__ans-head">
                <span class="qna__ans-badge">내 정리</span>
              </header>
              <p class="qna__ans-body">{{ entry.myNote }}</p>
            </article>
          </AccordionContent>
        </AccordionPanel>
      </Accordion>

      <p v-if="sorted.length === 0" class="t-center t-body qna__empty">
        조건에 맞는 질문이 없습니다.
      </p>
    </div>
  </section>

  <!-- 4. 채우는 방법 -->
  <RevealSection>
    <section class="section">
      <div class="wrap--narrow">
        <h2 class="t-title">질문 추가하는 법</h2>
        <p class="t-body qna__how-lead">
          <code>src/data/qnaData.js</code> 를 열고 <code>qnaEntries</code> 배열에 아래 모양대로 하나
          더 붙이면 됩니다. 화면 코드(<code>QnaView.vue</code>)는 손댈 필요가 없습니다.
        </p>

        <pre class="qna__code">{{
          `{
  id: 'qna-011',
  date: '2026-08-21',
  category: 'Vue Router',      // qnaCategories 중 하나
  tags: ['navigation guard', 'meta'],
  question: '내가 한 질문을 그대로',

  answer: {                    // 아직 못 물어봤으면 null
    text: '받은 대답을 정리해서',
    source: 'Claude',          // 'Claude' | '수업 중' | '공식 문서'
  },

  myNote: '그 답을 듣고 내가 이해한 것 / 코드에 반영한 것',
  isSample: false,
}`
        }}</pre>

        <div class="qna__how-tips">
          <div class="qna__tip">
            <h3 class="qna__tip-title">답변은 들은 대로</h3>
            <p class="t-small">
              받은 표현을 최대한 살려서 옮겨 두고, 요약과 해석은 <code>myNote</code> 칸에서 합니다.
            </p>
          </div>
          <div class="qna__tip">
            <h3 class="qna__tip-title">출처는 source 에</h3>
            <p class="t-small">
              같은 질문을 여러 곳에 물었다면 <code>source</code> 에 다 적어 둡니다. 나중에 어디서
              들은 이야기인지 헷갈릴 때 이 줄을 보게 됩니다.
            </p>
          </div>
          <div class="qna__tip">
            <h3 class="qna__tip-title">앞뒤로 이어지는 질문</h3>
            <p class="t-small">
              꼬리를 무는 질문은 하나로 합치지 말고 물어본 순서대로 넣습니다. 날짜가 같으면 배열에
              적은 순서대로 나옵니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  </RevealSection>
</template>

<style scoped>
.qna__hero {
  padding-top: 68px;
}

.qna__lead {
  margin: 18px auto 0;
  max-width: 600px;
}

/* 통계 */
.qna__stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  text-align: center;
}

.qna__stat {
  padding: 24px 12px;
  border-radius: var(--r-card);
  background: var(--bg-alt);
}

.qna__stat-num {
  font-size: 38px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  margin-bottom: 8px;
}

/* 필터 */
.qna__notice {
  margin-bottom: 24px;
}

.qna__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  margin-bottom: 14px;
}

.qna__search {
  flex: 1 1 280px;
}

.qna__search-clear {
  cursor: pointer;
  pointer-events: auto;
}

.qna__select {
  min-width: 180px;
}

.qna__count {
  margin-bottom: 18px;
}

.qna__reset {
  margin-left: 10px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--link);
  font-size: 13px;
  cursor: pointer;
}

/* 질문 목록 */
.qna__q-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-right: 12px;
  border-radius: 50%;
  background: var(--accent);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  flex-shrink: 0;
}

.qna__q-text {
  font-size: 16px;
  font-weight: 600;
  line-height: 1.45;
  text-align: left;
}

.qna__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
}

.qna__tag {
  font-size: 12px;
  color: var(--text-3);
}

/* 답변 블록 */
.qna__ans {
  padding: 18px 20px;
  border-radius: 14px;
  border-left: 3px solid var(--hairline-strong);
  background: var(--bg-elev);
}

.qna__ans + .qna__ans {
  margin-top: 12px;
}

.qna__ans--answer {
  border-left-color: var(--accent);
}

.qna__ans--mine {
  border-left-color: #34c759;
}

.qna__ans-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 8px;
}

.qna__ans-badge {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.qna__ans--prof .qna__ans-badge {
  color: var(--accent);
}

.qna__ans--ai .qna__ans-badge {
  color: #5e5ce6;
}

.qna__ans--mine .qna__ans-badge {
  color: #34c759;
}

.qna__ans-body {
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-2);
}

.qna__empty {
  padding: 50px 0;
}

/* 채우는 법 */
.qna__how-lead {
  margin: 10px 0 22px;
}

.qna__code {
  margin: 0;
  padding: 22px;
  border-radius: var(--r-card);
  background: var(--bg-alt);
  border: 1px solid var(--hairline);
  font-family: 'SF Mono', ui-monospace, Menlo, Consolas, monospace;
  font-size: 12.5px;
  line-height: 1.7;
  color: var(--text-2);
  overflow-x: auto;
}

.qna__how-tips {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: 26px;
}

.qna__tip-title {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 6px;
}

code {
  font-family: 'SF Mono', ui-monospace, Menlo, Consolas, monospace;
  font-size: 0.88em;
  padding: 2px 6px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--text) 8%, transparent);
}

@media (max-width: 834px) {
  .qna__stats {
    grid-template-columns: repeat(2, 1fr);
  }

  .qna__how-tips {
    grid-template-columns: 1fr;
  }
}
</style>
