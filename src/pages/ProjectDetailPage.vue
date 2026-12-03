<script setup>
import { computed, ref } from 'vue'
import { projects } from '../data/profile.js'

const props = defineProps({ id: { type: String, required: true } })
const idx = computed(() => projects.findIndex((p) => p.id === props.id))
const p = computed(() => projects[idx.value])
const prev = computed(() => projects[idx.value - 1])
const next = computed(() => projects[idx.value + 1])
const zoom = ref(null)
const isSvg = (src) => src.endsWith('.svg')
</script>

<template>
  <section v-if="p" class="page detail">
    <div class="container">
      <RouterLink to="/projects" class="back mono">← 프로젝트 목록</RouterLink>

      <header class="detail-head">
        <div>
          <p class="tag mono">{{ p.type }}</p>
          <h1 class="page-title">{{ p.title }}</h1>
          <p class="detail-sub">{{ p.subtitle }}</p>
          <p class="detail-sum">{{ p.summary }}</p>
          <div class="btns">
            <a v-for="l in p.links" :key="l.url" :href="l.url" target="_blank" rel="noopener" class="btn" :class="{ primary: l.label === 'GitHub' }">{{ l.label }} ↗</a>
          </div>
        </div>
        <div class="detail-cover" :class="{ diagram: isSvg(p.cover) }">
          <img :src="p.cover" :alt="`${p.title} 대표 이미지`" />
        </div>
      </header>

      <dl class="spec">
        <div><dt>기간</dt><dd>{{ p.period }}</dd></div>
        <div><dt>상태</dt><dd>{{ p.status }}</dd></div>
        <div class="wide"><dt>내 역할</dt><dd>{{ p.role }}</dd></div>
        <div class="wide"><dt>기술</dt><dd><ul class="chips"><li v-for="s in p.stack" :key="s">{{ s }}</li></ul></dd></div>
      </dl>

      <h2 class="detail-h2"><span class="mono">01</span>내가 한 일</h2>
      <ul class="did">
        <li v-for="d in p.did" :key="d"><i>✦</i>{{ d }}</li>
      </ul>

      <h2 class="detail-h2"><span class="mono">02</span>문제 해결 과정</h2>
      <div class="trouble">
        <article v-for="(t, i) in p.troubleshooting" :key="t.title" class="tcase">
          <h3><span class="mono">CASE {{ i + 1 }}</span>{{ t.title }}</h3>
          <div class="tflow">
            <div class="tstep"><h4>문제</h4><p>{{ t.problem }}</p></div>
            <div class="tstep"><h4>원인</h4><p>{{ t.cause }}</p></div>
            <div class="tstep hl"><h4>해결</h4><p>{{ t.solution }}</p></div>
            <div class="tstep"><h4>결과</h4><p>{{ t.result }}</p></div>
          </div>
        </article>
      </div>

      <h2 class="detail-h2"><span class="mono">03</span>화면 · 구조</h2>
      <div class="gallery">
        <figure v-for="g in p.gallery" :key="g.src" :class="{ diagram: isSvg(g.src) }">
          <button class="gimg" :aria-label="`${g.caption} 크게 보기`" @click="zoom = g"><img :src="g.src" :alt="g.caption" loading="lazy" /></button>
          <figcaption>{{ g.caption }}</figcaption>
        </figure>
      </div>

      <nav class="pager">
        <RouterLink v-if="prev" :to="`/projects/${prev.id}`" class="pager-l">← {{ prev.title }}</RouterLink><span v-else></span>
        <RouterLink v-if="next" :to="`/projects/${next.id}`" class="pager-r">{{ next.title }} →</RouterLink>
      </nav>
    </div>

    <Transition name="fade">
      <div v-if="zoom" class="lightbox" @click="zoom = null">
        <img :src="zoom.src" :alt="zoom.caption" />
        <p>{{ zoom.caption }}</p>
      </div>
    </Transition>
  </section>
  <section v-else class="page"><div class="container"><h1 class="page-title">프로젝트를 찾을 수 없어요</h1><RouterLink to="/projects" class="btn">목록으로</RouterLink></div></section>
</template>
