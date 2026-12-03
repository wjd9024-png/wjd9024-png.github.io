<script setup>
import { profile } from '../data/profile.js'
</script>

<template>
  <section class="page contact">
    <div class="container">
      <p class="tag mono">SIGNAL</p>
      <h1 class="page-title">연락처</h1>
      <p class="page-lead">백엔드·AI 개발자 포지션에 관심이 있어요. 신호를 보내 주시면 빠르게 답할게요.</p>
      <div class="contact-grid">
        <a :href="`mailto:${profile.links.email}`" class="ccard"><span class="mono">EMAIL</span><strong>{{ profile.links.email }}</strong></a>
        <a :href="profile.links.github" target="_blank" rel="noopener" class="ccard"><span class="mono">GITHUB</span><strong>github.com/wjd9024-png</strong></a>
        <a :href="profile.links.gitlab" target="_blank" rel="noopener" class="ccard"><span class="mono">SSAFY GITLAB</span><strong>lab.ssafy.com/wjd9024</strong></a>
      </div>
    </div>
  </section>
</template>
