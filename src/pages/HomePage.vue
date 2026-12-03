<script setup>
import { profile, projects } from '../data/profile.js'
import StarMapHero from '../components/StarMapHero.vue'
import ProjectCard from '../components/ProjectCard.vue'
const featured = projects.filter((p) => p.featured)
</script>

<template>
  <section class="hero">
    <div class="container">
      <p class="tag mono">✦ {{ profile.role.toUpperCase() }} ✦</p>
      <h1>제가 만든 프로젝트들이<br />하나의 <em>별자리</em>가 됩니다</h1>
      <p class="lead">백엔드·AI 개발자 오유정입니다. 별을 누르면 그 프로젝트로 이동할 수 있어요.</p>
      <div class="btns center">
        <RouterLink to="/projects" class="btn primary">프로젝트 보기</RouterLink>
        <RouterLink to="/about" class="btn">소개</RouterLink>
      </div>
      <StarMapHero />
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="tag mono">FEATURED PROJECTS</p>
          <h2>대표 프로젝트</h2>
        </div>
        <RouterLink to="/projects" class="link mono">전체 프로젝트 →</RouterLink>
      </div>
      <div class="pgrid">
        <ProjectCard v-for="p in featured" :key="p.id" :project="p" />
      </div>
    </div>
  </section>
</template>
