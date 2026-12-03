<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const canvas = ref(null)
let raf, stars = [], shooting = null, w, h, dpr

function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  w = window.innerWidth
  h = window.innerHeight
  const c = canvas.value
  c.width = w * dpr
  c.height = h * dpr
  const count = Math.round((w * h) / 4200)
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.2 + 0.2,
    a: Math.random() * Math.PI * 2,
    s: Math.random() * 0.02 + 0.004,
    warm: Math.random() < 0.12,
  }))
}

function frame() {
  const ctx = canvas.value.getContext('2d')
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, w, h)
  const parallax = window.scrollY * 0.04
  for (const s of stars) {
    s.a += s.s
    const o = 0.35 + Math.sin(s.a) * 0.35 + 0.3
    ctx.globalAlpha = o
    ctx.fillStyle = s.warm ? '#ffd98a' : '#dfe7ff'
    ctx.beginPath()
    ctx.arc(s.x, (s.y - parallax * s.r + h) % h, s.r, 0, Math.PI * 2)
    ctx.fill()
  }
  if (!shooting && Math.random() < 0.004) {
    shooting = { x: Math.random() * w * 0.7 + w * 0.3, y: Math.random() * h * 0.4, life: 0 }
  }
  if (shooting) {
    const { x, y, life } = shooting
    const len = 120
    const px = x - life * 9, py = y + life * 4.5
    const g = ctx.createLinearGradient(px, py, px + len, py - len / 2)
    g.addColorStop(0, 'rgba(255,255,255,0.9)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.globalAlpha = 1 - life / 40
    ctx.strokeStyle = g
    ctx.lineWidth = 1.2
    ctx.beginPath()
    ctx.moveTo(px, py)
    ctx.lineTo(px + len, py - len / 2)
    ctx.stroke()
    shooting.life++
    if (shooting.life > 40) shooting = null
  }
  ctx.globalAlpha = 1
  raf = requestAnimationFrame(frame)
}

onMounted(() => {
  resize()
  window.addEventListener('resize', resize)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    frame(); cancelAnimationFrame(raf)
  } else frame()
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('resize', resize)
})
</script>

<template>
  <canvas ref="canvas" class="starfield" aria-hidden="true"></canvas>
</template>
