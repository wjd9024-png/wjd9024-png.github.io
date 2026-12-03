<script setup>
import { ref } from 'vue'

const props = defineProps({
  project: { type: Object, required: true },
  openDefault: { type: Boolean, default: false },
})
const open = ref(props.openDefault)
</script>

<template>
  <article class="project" :class="{ open }">
    <header class="project-head">
      <div>
        <p class="project-meta">{{ project.type }} · {{ project.period }}</p>
        <h3>{{ project.title }} <small>{{ project.subtitle }}</small></h3>
        <p class="project-summary">{{ project.summary }}</p>
        <ul class="chips sm">
          <li v-for="s in project.stack" :key="s">{{ s }}</li>
        </ul>
      </div>
    </header>

    <div v-show="open" class="project-body">
      <div class="block">
        <h4>문제</h4>
        <p>{{ project.problem }}</p>
      </div>
      <div class="block">
        <h4>해결 방법</h4>
        <ul><li v-for="a in project.approach" :key="a">{{ a }}</li></ul>
      </div>
      <div class="block">
        <h4>결과</h4>
        <ul><li v-for="r in project.result" :key="r">{{ r }}</li></ul>
      </div>
    </div>

    <footer class="project-foot">
      <button class="link-btn" :aria-expanded="open" @click="open = !open">
        {{ open ? '접기' : '자세히 보기' }}
      </button>
      <a v-if="project.links.github" :href="project.links.github" target="_blank" rel="noopener" class="link-btn">
        GitHub ↗
      </a>
    </footer>
  </article>
</template>
