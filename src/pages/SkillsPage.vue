<script setup>
import { skills } from '../data/profile.js'
</script>

<template>
  <section class="page">
    <div class="container">
      <p class="tag mono">SKILLS</p>
      <h1 class="page-title">기술</h1>
      <p class="page-lead">프로젝트에서 실제로 써 본 기술만 적었어요. 오른쪽에 근거가 되는 프로젝트를 함께 표시했습니다.</p>
      <div class="skills">
        <div v-for="g in skills" :key="g.group" class="skill-row">
          <h2 class="mono">{{ g.group }}</h2>
          <ul class="chips lg"><li v-for="i in g.items" :key="i">{{ i }}</li></ul>
          <p class="proof">{{ g.proof }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
