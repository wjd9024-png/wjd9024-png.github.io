<script setup>
import { orbit, journey, algorithms } from '../data/profile.js'

const RX = 46, RY = 37
const points = orbit.map((o) => {
  const r = (o.angle * Math.PI) / 180
  const x = 50 + RX * Math.cos(r)
  const y = 50 + RY * Math.sin(r)
  return { ...o, x, y, below: y > 50 }
})
</script>

<template>
  <section class="page">
    <div class="container">
      <p class="tag mono">ORBIT</p>
      <h1 class="page-title">성장 궤도</h1>
      <p class="page-lead">SSAFY에서 거의 매주 프로젝트를 하며 Python 기초부터 웹, 백엔드, LLM, RAG·에이전트까지 궤도를 넓혀 왔어요.</p>

      <div class="orbit">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <ellipse cx="50" cy="50" :rx="RX" :ry="RY" class="ring" vector-effect="non-scaling-stroke" />
          <ellipse cx="50" cy="50" rx="27" ry="21" class="ring faint" vector-effect="non-scaling-stroke" />
        </svg>
        <div class="sun"></div>
        <div v-for="pt in points" :key="pt.when" class="o-pt" :class="{ below: pt.below }" :style="{ left: pt.x + '%', top: pt.y + '%' }">
          <i></i>
          <div><b>{{ pt.when }}</b><span>{{ pt.what }}</span></div>
        </div>
      </div>

      <div class="timeline">
        <section v-for="ph in journey" :key="ph.phase" class="phase" :class="{ hl: ph.highlight }">
          <div class="phase-head">
            <span class="mono">{{ ph.phase }}</span>
            <h2>{{ ph.title }}</h2>
          </div>
          <ul>
            <li v-for="it in ph.items" :key="it.no + it.title">
              <span class="t-no mono">{{ it.no }}</span>
              <div>
                <strong>{{ it.title }}</strong>
                <p>{{ it.desc }}</p>
                <span class="t-stack mono">{{ it.stack }}</span>
              </div>
              <div class="t-right">
                <span class="mono">{{ it.date }}</span>
                <RouterLink v-if="it.project" :to="`/projects/${it.project}`" class="t-link mono">프로젝트 →</RouterLink>
              </div>
            </li>
          </ul>
        </section>
      </div>

      <h2 class="group-title">알고리즘 학습</h2>
      <div class="table-wrap">
        <table class="algo">
          <thead><tr><th>주제</th><th>배운 내용</th><th>푼 문제</th></tr></thead>
          <tbody><tr v-for="a in algorithms" :key="a.topic"><td class="mono">{{ a.topic }}</td><td>{{ a.learned }}</td><td>{{ a.problems }}</td></tr></tbody>
        </table>
      </div>
    </div>
  </section>
</template>
