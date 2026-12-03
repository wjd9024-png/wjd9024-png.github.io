<script setup>
import { projects } from '../data/profile.js'
import ProjectCard from '../components/ProjectCard.vue'
const featured = projects.filter((p) => p.featured)
const rest = projects.filter((p) => !p.featured)
</script>

<template>
  <section class="page">
    <div class="container">
      <p class="tag mono">PROJECTS</p>
      <h1 class="page-title">프로젝트</h1>
      <p class="page-lead">직접 설계하고 구현한 프로젝트입니다. 카드를 누르면 맡은 역할, 한 일, 문제 해결 과정을 볼 수 있어요.</p>

      <h2 class="group-title">★ 대표 프로젝트</h2>
      <div class="pgrid">
        <ProjectCard v-for="p in featured" :key="p.id" :project="p" />
      </div>

      <h2 class="group-title">관통 · 협업 프로젝트</h2>
      <div class="pgrid">
        <ProjectCard v-for="p in rest" :key="p.id" :project="p" />
      </div>
    </div>
  </section>
</template>
