<script setup>
import { ref, computed } from 'vue'
import { starMap, featured } from '../data/profile.js'

const emit = defineEmits(['open'])
const byId = Object.fromEntries(starMap.stars.map((s) => [s.id, s]))
const selected = ref(null)
const sel = computed(() => byId[selected.value])
const detail = computed(() => sel.value && sel.value.ref && featured.find((f) => f.id === sel.value.ref))

const popStyle = computed(() => {
  const s = sel.value
  if (!s) return {}
  const st = {}
  if (s.x > 55) st.right = `${100 - s.x + 6}%`
  else st.left = `${s.x + 5}%`
  st.top = `${Math.min(Math.max(s.y - 22, 8), 52)}%`
  return st
})

function pick(id) {
  selected.value = selected.value === id ? null : id
}
const size = (m) => (m === 1 ? 14 : m === 2 ? 9 : 7)
</script>

<template>
  <section id="map" class="hero">
    <div class="container">
      <p class="tag mono">✦ 오유정의 별자리 지도 ✦</p>
      <h1>제가 만든 프로젝트들이<br />하나의 <em>별자리</em>가 됩니다</h1>
      <p class="lead">백엔드·AI 개발자 오유정입니다. 별을 누르면 그 프로젝트의 관측 기록이 열립니다.</p>

      <div class="map" @click.self="selected = null">
        <p class="map-hint mono">RA 00h — 24h · 백엔드·AI 자리</p>
        <p class="map-legend mono">● 1등성 대표작 · 2등성 협업·서비스 · 3등성 학습</p>
        <svg class="map-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line
            v-for="([a, b], i) in starMap.links" :key="i"
            :x1="byId[a].x" :y1="byId[a].y" :x2="byId[b].x" :y2="byId[b].y"
            :class="{ lit: selected === a || selected === b }"
            vector-effect="non-scaling-stroke"
          />
        </svg>
        <button
          v-for="s in starMap.stars" :key="s.id"
          class="star" :class="[`mag${s.mag}`, { on: selected === s.id }]"
          :style="{ left: s.x + '%', top: s.y + '%' }"
          :aria-pressed="selected === s.id"
          @click="pick(s.id)"
        >
          <i :style="{ width: size(s.mag) + 'px', height: size(s.mag) + 'px' }"></i>
          <b>{{ s.name }}</b>
          <small>{{ s.sub }}</small>
        </button>

        <p v-if="!sel" class="map-cta mono">✦ 반짝이는 별을 눌러 보세요</p>
        <Transition name="pop">
          <div v-if="sel" :key="sel.id" class="pop" :style="popStyle">
            <button class="pop-close" aria-label="닫기" @click="selected = null">×</button>
            <p class="k mono">{{ detail ? 'OBS · 관측 기록' : 'NOTE · 관측 메모' }}</p>
            <h4>{{ detail ? `${detail.title} — ${detail.subtitle}` : sel.name }}</h4>
            <template v-if="detail">
              <p><b>문제</b> {{ detail.problem }}</p>
              <p><b>결과</b> {{ detail.result[0] }}</p>
              <button class="more mono" @click="emit('open', detail.id)">자세히 보기 →</button>
            </template>
            <p v-else>{{ sel.desc }}</p>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>
