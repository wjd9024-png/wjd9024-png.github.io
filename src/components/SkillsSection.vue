<script setup>
import { skills } from '../data/profile.js'
</script>

<template>
  <section id="skills" class="section alt">
    <div class="container">
      <h2 class="section-title"><span>02</span>기술 스택</h2>
      <div class="skills">
        <div v-for="g in skills" :key="g.group" class="skill-row">
          <h3>{{ g.group }}</h3>
          <ul class="chips">
            <li v-for="i in g.items" :key="i">{{ i }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
