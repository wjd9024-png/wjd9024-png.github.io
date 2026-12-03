<script setup>
import { profile, strengths, skills } from '../data/profile.js'
</script>

<template>
  <section id="observer" class="section">
    <div class="container">
      <p class="tag mono">02 · OBSERVER</p>
      <h2>관측자 소개</h2>
      <div class="observer">
        <div class="obs-card mono">
          <p class="k">OBSERVER CARD</p>
          <dl>
            <dt>이름</dt><dd>{{ profile.name }}</dd>
            <dt>직무</dt><dd>{{ profile.role }}</dd>
            <dt>소속</dt><dd>SSAFY 16기</dd>
            <dt>주 관측</dt><dd>RAG · Agent · API</dd>
            <dt v-if="profile.links.email">교신</dt><dd v-if="profile.links.email">{{ profile.links.email }}</dd>
          </dl>
          <p class="status"><span class="dot"></span>{{ profile.status }}</p>
        </div>
        <div class="strengths">
          <p class="intro">{{ profile.intro }}</p>
          <article v-for="s in strengths" :key="s.title" class="strength">
            <h3><i>✦</i>{{ s.title }}</h3>
            <p>{{ s.body }}</p>
          </article>
        </div>
      </div>

      <h3 class="sub-title">관측 장비</h3>
      <div class="gear">
        <div v-for="g in skills" :key="g.group" class="gear-box">
          <h4 class="mono">{{ g.group }}</h4>
          <ul class="chips">
            <li v-for="i in g.items" :key="i">{{ i }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
