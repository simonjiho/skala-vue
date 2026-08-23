<script setup>
/* ----------------------------------------------------------------------------
 *  PracticeArchive.vue — 1~3일차 문법 실습 컴포넌트 보관함
 *  --------------------------------------------------------------------------
 *  수업 시간에 따라 만든 Sample*.vue 들을 그대로(코드 한 줄 안 고치고) 불러와
 *  실제로 눌러볼 수 있게 모아 둔 화면입니다.
 *
 *  Accordion 에 lazy 를 켜두었기 때문에, 펼치지 않은 묶음은 아예 렌더링되지
 *  않습니다. 24개를 한꺼번에 그리면 느려지니까요.
 *
 *  24개를 v-if 로 하나하나 나열하는 대신, 배열을 v-for 로 돌면서
 *  <component :is> 로 그립니다. (실습 레포 App.vue 에도 주석으로 있던 문법)
 * -------------------------------------------------------------------------- */
import Accordion from 'primevue/accordion'
import AccordionPanel from 'primevue/accordionpanel'
import AccordionHeader from 'primevue/accordionheader'
import AccordionContent from 'primevue/accordioncontent'

import SampleOne from '@/components/SampleOne.vue'
import SampleTwo from '@/components/SampleTwo.vue'
import SampleThree from '@/components/SampleThree.vue'
import SampleFour from '@/components/SampleFour.vue'
import SampleFive from '@/components/SampleFive.vue'
import SampleSix from '@/components/SampleSix.vue'
import SampleSeven from '@/components/SampleSeven.vue'
import SampleEight from '@/components/SampleEight.vue'
import SampleVIf from '@/components/SampleVIf.vue'
import SampleVueShow from '@/components/SampleVueShow.vue'
import SampleVFor from '@/components/SampleVFor.vue'
import SampleVOn from '@/components/SampleVOn.vue'
import SampleVOn2 from '@/components/SampleVOn2.vue'
import SampleEventModifier from '@/components/SampleEventModifier.vue'
import SampleVModel from '@/components/SampleVModel.vue'
import SampleVModel2 from '@/components/SampleVModel2.vue'
import SampleVModelModifiers from '@/components/SampleVModelModifiers.vue'
import SampleVOnce from '@/components/SampleVOnce.vue'
import SampleVMemo from '@/components/SampleVMemo.vue'
import SampleVPre from '@/components/SampleVPre.vue'
import SampleVCloak from '@/components/SampleVCloak.vue'
import SampleVueStyle from '@/components/SampleVueStyle.vue'
import SampleComputed from '@/components/SampleComputed.vue'
import PropsEmitParent from '@/components/PropsEmitParent.vue'

const groups = [
  {
    id: 'grp-basic',
    title: '반응성과 텍스트 출력',
    day: '1일차',
    items: [
      { label: 'ref() — 반응형 변수와 일반 변수의 차이', comp: SampleOne },
      { label: '{{ }} — 텍스트 보간', comp: SampleTwo },
      { label: 'v-text — 요소 전체를 텍스트로 채우기', comp: SampleFour },
      { label: 'v-html 과 XSS', comp: SampleThree },
    ],
  },
  {
    id: 'grp-bind',
    title: 'v-bind — 속성 바인딩',
    day: '1일차',
    items: [
      { label: 'v-bind 기본과 축약형(:)', comp: SampleFive },
      { label: '클래스 바인딩 — 객체 · 배열', comp: SampleSix },
      { label: '스타일 바인딩', comp: SampleSeven },
      { label: '단축 문법 정리', comp: SampleEight },
      { label: 'scoped 스타일과 외부 CSS', comp: SampleVueStyle },
    ],
  },
  {
    id: 'grp-render',
    title: '조건부 · 반복 렌더링',
    day: '2일차',
    items: [
      { label: 'v-if / v-else-if / v-else', comp: SampleVIf },
      { label: 'v-show — DOM 은 두고 CSS 로만 감추기', comp: SampleVueShow },
      { label: 'v-for — 배열 · 객체 · 객체 배열', comp: SampleVFor },
      { label: 'v-once — 한 번만 그리고 고정', comp: SampleVOnce },
      { label: 'v-memo — 의존성이 그대로면 다시 안 그림', comp: SampleVMemo },
      { label: 'v-pre — 컴파일하지 않고 원문 그대로', comp: SampleVPre },
      { label: 'v-cloak — 로딩 중 {{ }} 노출 막기', comp: SampleVCloak },
    ],
  },
  {
    id: 'grp-event',
    title: '이벤트와 양방향 바인딩',
    day: '2일차',
    items: [
      { label: 'v-on 기초', comp: SampleVOn },
      { label: 'v-on — 이벤트 객체($event) 활용', comp: SampleVOn2 },
      { label: '이벤트 수식어 — .prevent · .stop · .once', comp: SampleEventModifier },
      { label: 'v-model — 양방향 바인딩과 그 내부 원리', comp: SampleVModel },
      { label: 'v-model — 폼 요소별 매핑', comp: SampleVModel2 },
      { label: 'v-model 수식어 — .lazy · .number · .trim', comp: SampleVModelModifiers },
    ],
  },
  {
    id: 'grp-comp',
    title: 'Composition API 와 컴포넌트',
    day: '2~3일차',
    items: [
      { label: 'computed — 캐싱 동작을 일반 함수와 비교', comp: SampleComputed },
      { label: 'Props & Emits — 부모가 준 값과 자식이 올린 이벤트', comp: PropsEmitParent },
    ],
  },
]
</script>

<template>
  <Accordion :value="[]" multiple lazy class="parch">
    <AccordionPanel v-for="group in groups" :key="group.id" :value="group.id">
      <AccordionHeader>
        <span class="parch__title">{{ group.title }}</span>
        <span class="parch__meta">{{ group.day }} · {{ group.items.length }}개</span>
      </AccordionHeader>
      <AccordionContent>
        <div v-for="item in group.items" :key="item.label" class="parch__item">
          <p class="parch__label">{{ item.label }}</p>
          <div class="parch__demo">
            <component :is="item.comp" />
          </div>
        </div>
      </AccordionContent>
    </AccordionPanel>
  </Accordion>
</template>

<style scoped>
.parch__title {
  font-size: 17px;
  font-weight: 600;
}

.parch__meta {
  margin-left: 10px;
  font-size: 12px;
  color: var(--text-3);
  font-weight: 400;
}

.parch__item + .parch__item {
  margin-top: 18px;
}

.parch__label {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-3);
  margin-bottom: 8px;
}

/* 실습 컴포넌트들은 스캐폴딩 기본 스타일 위에서 만들어진 것이라
   여기서 최소한의 여백과 글자 크기만 잡아 줍니다. 컴포넌트 파일 자체는 그대로 둡니다. */
.parch__demo {
  padding: 18px 20px;
  border: 1px solid var(--hairline);
  border-radius: 14px;
  background: var(--bg-elev);
  font-size: 15px;
}

.parch__demo :deep(h2) {
  font-size: 17px;
  font-weight: 600;
  margin: 0 0 10px;
}

.parch__demo :deep(h3) {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-2);
  margin: 14px 0 6px;
}

.parch__demo :deep(p) {
  margin: 6px 0;
  font-size: 14px;
}

.parch__demo :deep(ul) {
  margin: 6px 0;
  padding-left: 18px;
  font-size: 14px;
}

.parch__demo :deep(button) {
  margin: 4px 6px 4px 0;
  padding: 6px 13px;
  border: 1px solid var(--hairline-strong);
  border-radius: var(--r-pill);
  background: var(--bg-alt);
  font-size: 13px;
  cursor: pointer;
}

.parch__demo :deep(input[type='text']),
.parch__demo :deep(input:not([type])),
.parch__demo :deep(textarea),
.parch__demo :deep(select) {
  padding: 7px 11px;
  border: 1px solid var(--hairline-strong);
  border-radius: 10px;
  background: var(--bg);
  color: var(--text);
  font-size: 14px;
}

.parch__demo :deep(a) {
  color: var(--link);
}

.parch__demo :deep(.practice-section) {
  display: block;
}
</style>
