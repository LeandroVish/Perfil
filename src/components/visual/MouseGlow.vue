<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

// Glow suave que segue o mouse — apenas Desktop (ponteiro fino + hover).
const glow = ref<HTMLElement | null>(null)
const enabled = ref(false)

let targetX = 0
let targetY = 0
let currentX = 0
let currentY = 0
let raf = 0
let running = false

function onMove(e: PointerEvent) {
  targetX = e.clientX
  targetY = e.clientY
  if (!running) {
    running = true
    raf = requestAnimationFrame(loop)
  }
}

function loop() {
  // Interpolação para um movimento fluido (lerp), só transform.
  currentX += (targetX - currentX) * 0.12
  currentY += (targetY - currentY) * 0.12
  if (glow.value) {
    glow.value.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`
  }

  // Para o loop quando já alcançou o alvo (cursor parado) → sem rAF ocioso.
  if (Math.abs(targetX - currentX) < 0.5 && Math.abs(targetY - currentY) < 0.5) {
    running = false
    return
  }
  raf = requestAnimationFrame(loop)
}

onMounted(() => {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!finePointer || reduce) return

  enabled.value = true
  targetX = currentX = window.innerWidth / 2
  targetY = currentY = window.innerHeight / 2
  window.addEventListener('pointermove', onMove, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onMove)
  cancelAnimationFrame(raf)
})
</script>

<template>
  <div v-if="enabled" ref="glow" class="mouse-glow" aria-hidden="true" />
</template>

<style scoped>
.mouse-glow {
  position: fixed;
  top: 0;
  left: 0;
  z-index: -5;
  height: 460px;
  width: 460px;
  border-radius: 9999px;
  background: radial-gradient(
    circle,
    color-mix(in oklch, var(--color-primary) 16%, transparent),
    transparent 62%
  );
  opacity: 0.6;
  pointer-events: none;
  will-change: transform;
}
</style>
