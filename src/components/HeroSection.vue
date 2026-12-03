<script setup>
import { profile } from '../data/profile.js'
</script>

<template>
  <section class="hero">
    <div class="container">
      <p class="eyebrow">{{ profile.role }}</p>
      <h1>{{ profile.headline }}</h1>
      <p class="hero-intro">{{ profile.intro }}</p>
      <ul class="chips">
        <li v-for="k in profile.keywords" :key="k">{{ k }}</li>
      </ul>
      <div class="hero-actions">
        <a href="#projects" class="btn primary">프로젝트 보기</a>
        <a :href="profile.links.github" target="_blank" rel="noopener" class="btn">GitHub</a>
      </div>
      <p class="status"><span class="dot"></span>{{ profile.status }}</p>
    </div>
  </section>
</template>
