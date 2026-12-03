<script setup>
import { featured, others } from '../data/profile.js'
const emit = defineEmits(['open'])
</script>

<template>
  <section id="records" class="section">
    <div class="container">
      <p class="tag mono">03 · OBSERVATION RECORDS</p>
      <h2>관측 기록</h2>
      <p class="section-lead">1등성은 직접 설계부터 끝까지 만든 대표 프로젝트예요. 카드를 누르면 문제와 해결 과정을 볼 수 있어요.</p>
      <div class="records">
        <button v-for="(p, i) in featured" :key="p.id" class="record" @click="emit('open', p.id)">
          <span class="record-no mono">OBS-0{{ i + 1 }} · {{ i < 2 ? '★ 1등성' : '2등성' }}</span>
          <strong>{{ p.title }}</strong>
          <span class="record-sub">{{ p.subtitle }}</span>
          <span class="record-sum">{{ p.summary }}</span>
          <ul class="chips">
            <li v-for="s in p.stack.slice(0, 4)" :key="s">{{ s }}</li>
          </ul>
          <span class="record-more mono">관측 기록 열기 →</span>
        </button>
      </div>
      <h3 class="sub-title">함께 관측한 기록</h3>
      <div class="mini-records">
        <article v-for="o in others" :key="o.title" class="mini">
          <span class="record-no mono">{{ o.tag }}</span>
          <strong>{{ o.title }}</strong>
          <p>{{ o.desc }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
