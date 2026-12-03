<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { profile } from './data/profile.js'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import TimelineSection from './components/TimelineSection.vue'
import ContactSection from './components/ContactSection.vue'

const nav = [
  { id: 'about', label: '소개' },
  { id: 'skills', label: '기술' },
  { id: 'projects', label: '프로젝트' },
  { id: 'journey', label: '성장 과정' },
  { id: 'contact', label: '연락처' },
]
const active = ref('')
const menuOpen = ref(false)
let observer

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) active.value = e.target.id
      })
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  nav.forEach((n) => {
    const el = document.getElementById(n.id)
    if (el) observer.observe(el)
  })
})
onBeforeUnmount(() => observer && observer.disconnect())
</script>

<template>
  <header class="topbar">
    <div class="container topbar-inner">
      <a href="#top" class="brand">{{ profile.name }}<span>.dev</span></a>
      <button class="menu-btn" :aria-expanded="menuOpen" aria-label="메뉴" @click="menuOpen = !menuOpen">
        <span></span><span></span>
      </button>
      <nav :class="{ open: menuOpen }">
        <a
          v-for="n in nav"
          :key="n.id"
          :href="`#${n.id}`"
          :class="{ active: active === n.id }"
          @click="menuOpen = false"
        >{{ n.label }}</a>
      </nav>
    </div>
  </header>

  <main id="top">
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <ProjectsSection />
    <TimelineSection />
    <ContactSection />
  </main>

  <footer class="footer">
    <div class="container">© {{ new Date().getFullYear() }} {{ profile.name }} · Built with Vue 3 &amp; Vite</div>
  </footer>
</template>
