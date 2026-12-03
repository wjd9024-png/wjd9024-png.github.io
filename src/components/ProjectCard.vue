<script setup>
defineProps({ project: { type: Object, required: true }, index: { type: Number, default: 0 } })
const isSvg = (src) => src.endsWith('.svg')
</script>

<template>
  <RouterLink :to="`/projects/${project.id}`" class="pcard" :class="{ big: project.featured }">
    <div class="pcard-img" :class="{ diagram: isSvg(project.cover) }">
      <img :src="project.cover" :alt="`${project.title} 이미지`" loading="lazy" />
      <span class="pcard-badge mono">{{ project.featured ? '★ 대표 프로젝트' : '프로젝트' }}</span>
    </div>
    <div class="pcard-body">
      <p class="pcard-meta mono">{{ project.type }} · {{ project.period }}</p>
      <h3>{{ project.title }}</h3>
      <p class="pcard-sub">{{ project.subtitle }}</p>
      <p class="pcard-role"><b>역할</b>{{ project.role }}</p>
      <ul class="chips">
        <li v-for="s in project.stack.slice(0, 5)" :key="s">{{ s }}</li>
      </ul>
      <span class="pcard-more mono">역할 · 문제 해결 과정 보기 →</span>
    </div>
  </RouterLink>
</template>
