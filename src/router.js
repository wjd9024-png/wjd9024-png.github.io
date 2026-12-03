import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'

const routes = [
  { path: '/', component: HomePage, meta: { title: '홈' } },
  { path: '/about', component: () => import('./pages/AboutPage.vue'), meta: { title: '소개' } },
  { path: '/projects', component: () => import('./pages/ProjectsPage.vue'), meta: { title: '프로젝트' } },
  { path: '/projects/:id', component: () => import('./pages/ProjectDetailPage.vue'), props: true, meta: { title: '프로젝트' } },
  { path: '/skills', component: () => import('./pages/SkillsPage.vue'), meta: { title: '기술' } },
  { path: '/journey', component: () => import('./pages/JourneyPage.vue'), meta: { title: '성장 궤도' } },
  { path: '/contact', component: () => import('./pages/ContactPage.vue'), meta: { title: '연락처' } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

// GitHub Pages는 서버 라우팅이 없어서 해시(#/...) 방식을 씁니다.
const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  document.title = to.path === '/' ? '오유정 · 별자리 지도 포트폴리오' : `${to.meta.title} · 오유정 포트폴리오`
})

export default router
