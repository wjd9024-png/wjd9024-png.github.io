<script setup>
import { profile, facts, strengths, experiences, certifications } from '../data/profile.js'
</script>

<template>
  <section class="page">
    <div class="container">
      <p class="tag mono">ABOUT</p>
      <h1 class="page-title">소개</h1>
      <div class="about">
        <div class="obs-card">
          <p class="k mono">OBSERVER CARD</p>
          <dl>
            <template v-for="f in facts" :key="f.label"><dt>{{ f.label }}</dt><dd>{{ f.value }}</dd></template>
            <dt>Email</dt><dd>{{ profile.links.email }}</dd>
          </dl>
          <p class="status"><span class="dot"></span>{{ profile.status }}</p>
          <div class="btns">
            <a :href="profile.links.github" target="_blank" rel="noopener" class="btn small">GitHub ↗</a>
            <a :href="profile.links.gitlab" target="_blank" rel="noopener" class="btn small">SSAFY GitLab ↗</a>
          </div>
        </div>
        <div>
          <h2 class="about-head">{{ profile.headline }}</h2>
          <p class="intro">{{ profile.intro }}</p>
          <article v-for="s in strengths" :key="s.title" class="strength">
            <h3><i>✦</i>{{ s.title }}</h3>
            <p>{{ s.body }}</p>
          </article>
        </div>
      </div>

      <div class="two-col">
        <div>
          <h2 class="group-title">경험</h2>
          <ul class="exp">
            <li v-for="e in experiences" :key="e.title"><strong>{{ e.title }}</strong><p>{{ e.desc }}</p></li>
          </ul>
        </div>
        <div>
          <h2 class="group-title">자격증</h2>
          <ul class="exp">
            <li v-for="c in certifications" :key="c.title"><strong>{{ c.title }}</strong><p>{{ c.status }}</p></li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
