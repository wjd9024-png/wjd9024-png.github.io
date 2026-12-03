<script setup>
import { strengths, education } from '../data/profile.js'
</script>

<template>
  <section id="about" class="section">
    <div class="container">
      <h2 class="section-title"><span>01</span>이렇게 일합니다</h2>
      <div class="grid-3">
        <article v-for="s in strengths" :key="s.title" class="card">
          <h3>{{ s.title }}</h3>
          <p>{{ s.body }}</p>
        </article>
      </div>
      <div class="edu">
        <div v-for="e in education" :key="e.title" class="edu-item">
          <div>
            <strong>{{ e.title }}</strong>
            <p>{{ e.desc }}</p>
          </div>
          <span class="muted">{{ e.period }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
