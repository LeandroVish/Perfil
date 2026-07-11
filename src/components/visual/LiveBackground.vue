<script setup lang="ts">
// Fundo vivo, extremamente sutil: gradientes radiais suaves em movimento lento,
// com uma camada de noise fina por cima. Puramente decorativo.
</script>

<template>
  <div class="live-bg" aria-hidden="true">
    <div class="live-bg__aurora" />
    <div class="live-bg__noise" />
  </div>
</template>

<style scoped>
.live-bg {
  position: fixed;
  inset: 0;
  z-index: -10;
  overflow: hidden;
  pointer-events: none;
}

/* Luz radial suave que respira lentamente (só transform, compositada na GPU) */
.live-bg__aurora {
  position: absolute;
  inset: -15%;
  background:
    radial-gradient(
      40% 40% at 20% 22%,
      color-mix(in oklch, var(--color-primary) 16%, transparent),
      transparent 70%
    ),
    radial-gradient(
      36% 36% at 82% 18%,
      color-mix(in oklch, var(--color-accent) 13%, transparent),
      transparent 70%
    );
  transform: translateZ(0);
  animation: aurora-drift 40s var(--ease-in-out-soft) infinite;
  will-change: transform;
}

/* Noise fino estático, blend normal em opacidade baixa (barato) */
.live-bg__noise {
  position: absolute;
  inset: 0;
  opacity: 0.025;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

@keyframes aurora-drift {
  0%,
  100% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  50% {
    transform: translate3d(1.5%, -1.5%, 0) scale(1.04);
  }
}

@media (prefers-reduced-motion: reduce) {
  .live-bg__aurora {
    animation: none;
  }
}
</style>
