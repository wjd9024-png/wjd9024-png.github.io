<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { profile } from './data/profile.js'
import StarField from './components/StarField.vue'

const nav = [
  { to: '/', label: '홈', exact: true },
  { to: '/about', label: '소개' },
  { to: '/projects', label: '프로젝트' },
  { to: '/skills', label: '기술' },
  { to: '/journey', label: '성장 궤도' },
  { to: '/contact', label: '연락처' },
]
const route = useRoute()
const menuOpen = ref(false)
watch(() => route.fullPath, () => (menuOpen.value = false))
const isActive = (n) => (n.exact ? route.path === n.to : route.path.startsWith(n.to))
</script>

<template>
  <StarField />
  <header class="topbar">
    <div class="container topbar-inner">
      <RouterLink to="/" class="brand">{{ profile.nameEn }}<i> ✦ </i>STAR MAP</RouterLink>
      <button class="menu-btn" :aria-expanded="menuOpen" aria-label="메뉴" @click="menuOpen = !menuOpen">
        <span></span><span></span>
      </button>
      <nav :class="{ open: menuOpen }">
        <RouterLink v-for="n in nav" :key="n.to" :to="n.to" :class="{ active: isActive(n) }">{{ n.label }}</RouterLink>
      </nav>
    </div>
  </header>

  <main>
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
  </main>

  <footer class="footer">
    <div class="container footer-inner">
      <span>© {{ new Date().getFullYear() }} {{ profile.name }}</span>
      <span class="footer-links">
        <a :href="profile.links.github" target="_blank" rel="noopener">GitHub</a>
        <a :href="profile.links.gitlab" target="_blank" rel="noopener">SSAFY GitLab</a>
        <a :href="`mailto:${profile.links.email}`">Email</a>
      </span>
    </div>
  </footer>
</template>
