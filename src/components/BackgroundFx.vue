<template>
  <canvas ref="canvasRef" class="bg-canvas"></canvas>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvasRef = ref(null)
let ctx
let animationId
let particles = []

// 萤火虫的颜色，稍微偏一点点黄绿，更有真实感
const Color = '180, 255, 150' 

const resize = () => {
  if (!canvasRef.value) return
  canvasRef.value.width = window.innerWidth
  canvasRef.value.height = window.innerHeight
}

onMounted(() => {
  const canvas = canvasRef.value
  ctx = canvas.getContext('2d')

  window.addEventListener('resize', resize)
  resize()

  for (let i = 0; i < 60; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 2.5 + 1,
      alpha: Math.random(),
      alphaSpeed: (Math.random() * 0.02) + 0.005
    })
  }

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    particles.forEach((p) => {
      p.vx += (Math.random() - 0.5) * 0.05
      p.vy += (Math.random() - 0.5) * 0.05
      
      p.vx = Math.max(-1, Math.min(1, p.vx))
      p.vy = Math.max(-1, Math.min(1, p.vy))

      p.x += p.vx
      p.y += p.vy

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1

      p.alpha += p.alphaSpeed
      if (p.alpha > 1 || p.alpha < 0.1) {
        p.alphaSpeed *= -1
      }

      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${Color}, ${p.alpha})` 
      ctx.shadowBlur = 20
      ctx.shadowColor = `rgba(${Color}, ${p.alpha})`
      ctx.fill()
    })

    animationId = requestAnimationFrame(draw)
  }
  
  draw()
})

onUnmounted(() => {
  cancelAnimationFrame(animationId)
  window.removeEventListener('resize', resize)
})
</script>

<style scoped>
.bg-canvas {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 1;
  pointer-events: none;
}
</style>