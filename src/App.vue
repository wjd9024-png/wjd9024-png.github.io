<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { profile } from './data/profile.js'
import StarField from './components/StarField.vue'
import StarMapHero from './components/StarMapHero.vue'
import ObserverSection from './components/ObserverSection.vue'
import RecordsSection from './components/RecordsSection.vue'
import OrbitSection from './components/OrbitSection.vue'
import ContactSection from './components/ContactSection.vue'
import ProjectModal from './components/ProjectModal.vue'

const nav = [
  { id: 'map', label: '별자리 지도' },
  { id: 'observer', label: '관측자' },
  { id: 'records', label: '관측 기록' },
  { id: 'orbit', label: '궤도' },
  { id: 'contact', label: '교신' },
]
const active = ref('map')
const menuOpen = ref(false)
const modalId = ref(null)
let observer

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (active.value = e.target.id)),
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
  <StarField />
  <header class="topbar">
    <div class="container topbar-inner">
      <a href="#map" class="brand">{{ profile.nameEn }}<i> ✦ </i>STAR MAP</a>
      <button class="menu-btn" :aria-expanded="menuOpen" aria-label="메뉴" @click="menuOpen = !menuOpen">
        <span></span><span></span>
      </button>
      <nav :class="{ open: menuOpen }">
        <a v-for="n in nav" :key="n.id" :href="`#${n.id}`" :class="{ active: active === n.id }" @click="menuOpen = false">{{ n.label }}</a>
      </nav>
    </div>
  </header>

  <main>
    <StarMapHero @open="modalId = $event" />
    <ObserverSection />
    <RecordsSection @open="modalId = $event" />
    <OrbitSection />
    <ContactSection />
  </main>

  <footer class="footer">
    <div class="container">© {{ new Date().getFullYear() }} {{ profile.name }} · 관측 기록은 계속 업데이트 중</div>
  </footer>

  <ProjectModal :id="modalId" @close="modalId = null" />
</template>
