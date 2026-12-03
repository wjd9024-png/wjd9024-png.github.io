<script setup>
import { profile } from '../data/profile.js'
</script>

<template>
  <section id="contact" class="section">
    <div class="container contact">
      <h2 class="section-title"><span>05</span>연락처</h2>
      <p class="section-lead">백엔드·AI 개발자 포지션에 관심이 있습니다. 편하게 연락 주세요.</p>
      <div class="hero-actions">
        <a v-if="profile.links.email" :href="`mailto:${profile.links.email}`" class="btn primary">이메일 보내기</a>
        <a :href="profile.links.github" target="_blank" rel="noopener" class="btn">GitHub</a>
        <a v-if="profile.links.blog" :href="profile.links.blog" target="_blank" rel="noopener" class="btn">Blog</a>
      </div>
    </div>
  </section>
</template>
