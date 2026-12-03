<script setup>
import { computed, watch, onBeforeUnmount } from 'vue'
import { featured } from '../data/profile.js'

const props = defineProps({ id: { type: String, default: null } })
const emit = defineEmits(['close'])
const p = computed(() => featured.find((f) => f.id === props.id))

function onKey(e) {
  if (e.key === 'Escape') emit('close')
}
watch(p, (v) => {
  document.body.style.overflow = v ? 'hidden' : ''
  if (v) window.addEventListener('keydown', onKey)
  else window.removeEventListener('keydown', onKey)
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Transition name="fade">
    <div v-if="p" class="modal-bg" @click.self="emit('close')">
      <article class="modal" role="dialog" aria-modal="true" :aria-label="p.title">
        <button class="pop-close" aria-label="닫기" @click="emit('close')">×</button>
        <p class="k mono">{{ p.type }} · {{ p.period }}</p>
        <h3>{{ p.title }} <small>{{ p.subtitle }}</small></h3>
        <p class="summary">{{ p.summary }}</p>
        <div class="modal-grid">
          <div><h4>문제</h4><p>{{ p.problem }}</p></div>
          <div><h4>해결 방법</h4><ul><li v-for="a in p.approach" :key="a">{{ a }}</li></ul></div>
          <div><h4>결과</h4><ul><li v-for="r in p.result" :key="r">{{ r }}</li></ul></div>
        </div>
        <ul class="chips">
          <li v-for="s in p.stack" :key="s">{{ s }}</li>
        </ul>
        <a v-if="p.links.github" :href="p.links.github" target="_blank" rel="noopener" class="btn">GitHub ↗</a>
      </article>
    </div>
  </Transition>
</template>
