<script setup>
import { profile } from '../data/profile.js'
</script>

<template>
  <section id="contact" class="section contact">
    <div class="container">
      <p class="tag mono">05 · SIGNAL</p>
      <h2>교신하기</h2>
      <p class="section-lead">백엔드·AI 개발자 포지션에 관심이 있어요. 신호를 보내 주시면 빠르게 답할게요.</p>
      <div class="btns">
        <a v-if="profile.links.email" :href="`mailto:${profile.links.email}`" class="btn primary">✉ {{ profile.links.email }}</a>
        <a :href="profile.links.github" target="_blank" rel="noopener" class="btn">GitHub ↗</a>
        <a v-if="profile.links.blog" :href="profile.links.blog" target="_blank" rel="noopener" class="btn">Blog ↗</a>
      </div>
    </div>
  </section>
</template>
