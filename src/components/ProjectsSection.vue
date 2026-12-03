<script setup>
import { featured, others } from '../data/profile.js'
import ProjectCard from './ProjectCard.vue'
</script>

<template>
  <section id="projects" class="section">
    <div class="container">
      <h2 class="section-title"><span>03</span>대표 프로젝트</h2>
      <div class="projects">
        <ProjectCard v-for="(p, i) in featured" :key="p.id" :project="p" :open-default="i === 0" />
      </div>

      <h3 class="sub-title">협업 · 설계 경험</h3>
      <div class="grid-3">
        <article v-for="o in others" :key="o.title" class="card small">
          <span class="tag">{{ o.tag }}</span>
          <h4>{{ o.title }}</h4>
          <p>{{ o.desc }}</p>
          <ul class="chips sm">
            <li v-for="s in o.stack" :key="s">{{ s }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
