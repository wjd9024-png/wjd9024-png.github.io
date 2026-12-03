<script setup>
import { orbit, timeline } from '../data/profile.js'

const RX = 46, RY = 37
const points = orbit.map((o) => {
  const r = (o.angle * Math.PI) / 180
  const x = 50 + RX * Math.cos(r)
  const y = 50 + RY * Math.sin(r)
  return { ...o, x, y, below: y > 50 }
})
</script>

<template>
  <section id="orbit" class="section">
    <div class="container">
      <p class="tag mono">04 · ORBIT</p>
      <h2>성장 궤도</h2>
      <p class="section-lead">SSAFY에서 거의 매주 프로젝트를 하며 한 바퀴씩 궤도를 넓혀 왔어요.</p>
      <div class="orbit">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <ellipse cx="50" cy="50" :rx="RX" :ry="RY" class="ring" vector-effect="non-scaling-stroke" />
          <ellipse cx="50" cy="50" rx="27" ry="21" class="ring faint" vector-effect="non-scaling-stroke" />
        </svg>
        <div class="sun"></div>
        <div v-for="p in points" :key="p.when" class="o-pt" :class="{ below: p.below }" :style="{ left: p.x + '%', top: p.y + '%' }">
          <i></i>
          <div><b>{{ p.when }}</b><span>{{ p.what }}</span></div>
        </div>
      </div>

      <ol class="log">
        <li v-for="t in timeline" :key="t.no">
          <span class="mono no">{{ t.no }}</span>
          <span class="t">{{ t.title }}</span>
          <span class="mono d">{{ t.date }}</span>
        </li>
      </ol>
    </div>
  </section>
</template>
