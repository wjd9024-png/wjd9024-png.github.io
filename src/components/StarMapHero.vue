<script setup>
import { ref, computed } from 'vue'
import { starMap, projects } from '../data/profile.js'

const byId = Object.fromEntries(starMap.stars.map((s) => [s.id, s]))
const selected = ref(null)
const sel = computed(() => byId[selected.value])
const project = computed(() => sel.value && projects.find((p) => p.id === sel.value.id))

const popStyle = computed(() => {
  const s = sel.value
  if (!s) return {}
  const st = { top: `${Math.min(Math.max(s.y - 22, 8), 50)}%` }
  if (s.x > 55) st.right = `${100 - s.x + 6}%`
  else st.left = `${s.x + 5}%`
  return st
})
const pick = (id) => (selected.value = selected.value === id ? null : id)
const size = (m) => (m === 1 ? 14 : m === 2 ? 9 : 7)
</script>

<template>
  <div class="map" @click.self="selected = null">
    <p class="map-hint mono">RA 00h — 24h · 백엔드·AI 자리</p>
    <p class="map-legend mono">● 1등성 대표작 · 2등성 서비스·협업 · 3등성 학습</p>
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
        <template v-if="project">
          <p class="k mono">PROJECT · {{ project.type }}</p>
          <h4>{{ project.title }} — {{ project.subtitle }}</h4>
          <p><b>역할</b> {{ project.role }}</p>
          <p><b>문제 해결</b> {{ project.troubleshooting[0].title }}</p>
          <RouterLink :to="`/projects/${project.id}`" class="more mono">프로젝트 자세히 보기 →</RouterLink>
        </template>
        <template v-else>
          <p class="k mono">LEARNING · 학습 기록</p>
          <h4>{{ sel.name }}</h4>
          <p>{{ sel.desc }}</p>
          <RouterLink :to="sel.to" class="more mono">성장 궤도에서 보기 →</RouterLink>
        </template>
      </div>
    </Transition>
  </div>
</template>
