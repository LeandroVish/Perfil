<script setup lang="ts">
import { computed, onBeforeUnmount, ref, type Component } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Home, Lightbulb, Mail, User } from '@lucide/vue'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()

interface NavItem {
  to: string
  name: string
  label: string
  icon: Component
}

const items = computed<NavItem[]>(() => [
  { to: '/', name: 'home', label: t('nav.home'), icon: Home },
  { to: '/sobre', name: 'about', label: t('nav.about'), icon: User },
  { to: '/pensamentos', name: 'thoughts', label: t('nav.thoughts'), icon: Lightbulb },
  { to: '/contato', name: 'contact', label: t('nav.contact'), icon: Mail },
])

function matches(name: string) {
  if (route.name === name) return true
  return name === 'thoughts' && (route.name === 'nether' || route.name === 'the-end')
}

const activeIndex = computed(() => {
  const idx = items.value.findIndex((i) => matches(i.name))
  return idx === -1 ? 0 : idx
})

// ===== Transição em onda que cobre a tela e troca de página =====
type Phase = 'idle' | 'cover' | 'reveal'
const phase = ref<Phase>('idle')
const timers: ReturnType<typeof setTimeout>[] = []

function navigate(item: NavItem) {
  if (matches(item.name) || phase.value !== 'idle') return

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    router.push(item.to)
    return
  }

  // 1) O líquido sobe e cobre a tela.
  phase.value = 'cover'

  // 2) Com a tela coberta, troca a página por baixo.
  timers.push(
    setTimeout(() => {
      router.push(item.to)
      phase.value = 'reveal'
    }, 620),
  )

  // 3) O líquido continua subindo e some, revelando a nova página.
  timers.push(
    setTimeout(() => {
      phase.value = 'idle'
    }, 620 + 680),
  )
}

onBeforeUnmount(() => timers.forEach(clearTimeout))
</script>

<template>
  <nav
    class="mnav md:hidden"
    :style="{ '--tabs': items.length, '--active': activeIndex }"
    aria-label="Navegação principal"
  >
    <!-- Crista de onda viva: a própria barra é uma onda que flui -->
    <div class="mnav__crest" aria-hidden="true">
      <svg class="mnav__wave mnav__wave--back" viewBox="0 0 1440 40" preserveAspectRatio="none">
        <path
          d="M0,20 q60,-11 120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 L1440,40 L0,40 Z"
        />
      </svg>
      <svg class="mnav__wave mnav__wave--front" viewBox="0 0 1440 40" preserveAspectRatio="none">
        <path
          d="M0,22 q60,-14 120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 L1440,40 L0,40 Z"
        />
      </svg>
    </div>

    <!-- Realce que desliza sob o ícone ativo -->
    <span class="mnav__glow" aria-hidden="true" />

    <div class="mnav__tabs">
      <button
        v-for="item in items"
        :key="item.name"
        type="button"
        class="mnav__tab"
        :class="{ 'is-active': matches(item.name) }"
        :aria-current="matches(item.name) ? 'page' : undefined"
        @click="navigate(item)"
      >
        <span class="mnav__icon">
          <component :is="item.icon" :size="22" :stroke-width="2.2" />
        </span>
        <span class="mnav__label">{{ item.label }}</span>
      </button>
    </div>
  </nav>

  <!-- Overlay: líquido em camadas que sobe, cobre a tela e revela a nova página -->
  <div
    class="wave-cover md:hidden"
    :class="`wave-cover--${phase}`"
    aria-hidden="true"
  >
    <div class="wc-layer wc-layer--back">
      <svg class="wc-edge wc-edge--top" viewBox="0 0 2880 200" preserveAspectRatio="none">
        <path
          d="M0,118 C160,100 260,150 420,138 C560,128 640,80 780,96 C920,112 1020,150 1160,132 C1280,118 1360,108 1440,118 C1600,100 1700,150 1860,138 C2000,128 2080,80 2220,96 C2360,112 2460,150 2600,132 C2720,118 2800,108 2880,118 L2880,200 L0,200 Z"
        />
      </svg>
      <div class="wc-body" />
      <svg class="wc-edge wc-edge--bottom" viewBox="0 0 2880 200" preserveAspectRatio="none">
        <path
          d="M0,82 C160,100 260,50 420,62 C560,72 640,120 780,104 C920,88 1020,50 1160,68 C1280,82 1360,92 1440,82 C1600,100 1700,50 1860,62 C2000,72 2080,120 2220,104 C2360,88 2460,50 2600,68 C2720,82 2800,92 2880,82 L2880,0 L0,0 Z"
        />
      </svg>
    </div>

    <div class="wc-layer wc-layer--front">
      <svg class="wc-edge wc-edge--top" viewBox="0 0 2880 200" preserveAspectRatio="none">
        <path
          d="M0,120 C150,72 250,64 380,100 C520,140 620,150 760,116 C900,86 980,48 1120,78 C1250,104 1330,138 1440,120 C1590,72 1690,64 1820,100 C1960,140 2060,150 2200,116 C2340,86 2420,48 2560,78 C2690,104 2770,138 2880,120 L2880,200 L0,200 Z"
        />
      </svg>
      <div class="wc-body" />
      <svg class="wc-edge wc-edge--bottom" viewBox="0 0 2880 200" preserveAspectRatio="none">
        <path
          d="M0,80 C150,128 250,136 380,100 C520,60 620,50 760,84 C900,114 980,152 1120,122 C1250,96 1330,62 1440,80 C1590,128 1690,136 1820,100 C1960,60 2060,50 2200,84 C2340,114 2420,152 2560,122 C2690,96 2770,62 2880,80 L2880,0 L0,0 Z"
        />
      </svg>
    </div>
  </div>
</template>

<style scoped>
.mnav {
  position: fixed;
  inset-inline: 0;
  bottom: 0;
  z-index: 50;
  padding-bottom: env(safe-area-inset-bottom, 0px);
  background: color-mix(in oklch, var(--color-surface) 82%, transparent);
  backdrop-filter: blur(16px) saturate(1.5);
  box-shadow: 0 -12px 30px -18px rgba(0, 0, 0, 0.5);
}

/* ===== Crista de onda viva no topo da barra ===== */
.mnav__crest {
  position: absolute;
  inset-inline: 0;
  bottom: 100%;
  height: 20px;
  overflow: hidden;
  pointer-events: none;
  filter: drop-shadow(0 -3px 6px color-mix(in oklch, var(--color-primary) 22%, transparent));
}

.mnav__wave {
  position: absolute;
  inset-block: 0;
  left: 0;
  width: 200%;
  height: 100%;
  display: block;
  will-change: transform;
}

.mnav__wave path {
  fill: currentColor;
}

/* Camada de trás: mistura barra + primária, mais lenta e sutil */
.mnav__wave--back {
  color: color-mix(in oklch, var(--color-primary) 30%, var(--color-surface));
  opacity: 0.55;
  animation: crest-flow 9s linear infinite;
}

/* Camada da frente: cor do tema, um pouco mais rápida */
.mnav__wave--front {
  color: color-mix(in oklch, var(--color-surface) 80%, transparent);
  animation: crest-flow 6s linear infinite;
}

@keyframes crest-flow {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

/* ===== Realce deslizante do item ativo ===== */
.mnav__glow {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: calc(100% / var(--tabs));
  transform: translateX(calc(var(--active) * 100%));
  transition: transform 0.5s cubic-bezier(0.34, 1.4, 0.64, 1);
  pointer-events: none;
}

.mnav__glow::before {
  content: '';
  position: absolute;
  bottom: calc(env(safe-area-inset-bottom, 0px) + 6px);
  left: 50%;
  height: 3px;
  width: 34px;
  transform: translateX(-50%);
  border-radius: 9999px;
  background: var(--color-primary);
  box-shadow: 0 0 12px 1px color-mix(in oklch, var(--color-primary) 70%, transparent);
}

.mnav__glow::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(
    60% 60% at 50% 40%,
    color-mix(in oklch, var(--color-primary) 22%, transparent),
    transparent 70%
  );
}

/* ===== Abas ===== */
.mnav__tabs {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(var(--tabs), 1fr);
}

.mnav__tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding: 10px 0 12px;
  color: var(--color-muted);
  background: transparent;
  transition: color 0.25s ease;
  -webkit-tap-highlight-color: transparent;
}

.mnav__icon {
  display: grid;
  place-items: center;
  transition:
    transform 0.4s cubic-bezier(0.34, 1.4, 0.64, 1),
    color 0.25s ease;
  will-change: transform;
}

.mnav__tab.is-active {
  color: var(--color-primary);
}

.mnav__tab.is-active .mnav__icon {
  transform: translateY(-3px) scale(1.08);
}

.mnav__label {
  font-size: 0.66rem;
  font-weight: 600;
  letter-spacing: 0.01em;
}

/* ===== Overlay líquido (cobre a tela) ===== */
.wave-cover {
  position: fixed;
  inset: 0;
  z-index: 60;
  overflow: hidden;
  pointer-events: none;
}

.wave-cover--idle {
  visibility: hidden;
}

.wave-cover--cover,
.wave-cover--reveal {
  pointer-events: auto;
}

/* Cada camada: borda de onda no topo, corpo sólido, onda embaixo */
.wc-layer {
  position: absolute;
  left: 0;
  width: 100%;
  top: 0;
  height: 140vh;
  transform: translateY(112vh);
  will-change: transform;
}

.wc-edge {
  position: absolute;
  left: 0;
  width: 200%;
  height: clamp(64px, 13vh, 150px);
  display: block;
  will-change: transform;
}

.wc-edge path {
  fill: currentColor;
}

.wc-edge--top {
  top: 0;
  animation: crest-flow 6.5s linear infinite;
}

.wc-edge--bottom {
  bottom: 0;
  animation: crest-flow 6.5s linear infinite reverse;
}

.wc-body {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(clamp(64px, 13vh, 150px) - 1px);
  bottom: calc(clamp(64px, 13vh, 150px) - 1px);
  /* leve reflexo de luz na superfície do líquido */
  background: linear-gradient(
    180deg,
    color-mix(in oklch, currentColor 84%, white 16%) 0%,
    currentColor 22%
  );
}

/* Camada de trás: primária suavizada, mais lenta e defasada (parallax) */
.wc-layer--back {
  color: color-mix(in oklch, var(--color-primary) 60%, var(--color-surface));
  opacity: 0.92;
}

.wc-layer--back .wc-edge {
  animation-duration: 9s;
  animation-delay: -3s;
}

/* Camada da frente: cor cheia do tema, lidera a subida */
.wc-layer--front {
  color: var(--color-primary);
  filter: drop-shadow(0 -6px 30px color-mix(in oklch, var(--color-primary) 30%, transparent));
}

.wc-layer--front .wc-edge--bottom {
  animation-delay: -1.5s;
}

/* Sobe e cobre (desaceleração suave) */
.wave-cover--cover .wc-layer {
  transform: translateY(-20vh);
  transition: transform 0.62s cubic-bezier(0.16, 1, 0.3, 1);
}

.wave-cover--cover .wc-layer--front {
  transition-duration: 0.54s;
}

/* Continua subindo e revela a nova página */
.wave-cover--reveal .wc-layer {
  transform: translateY(-142vh);
  transition: transform 0.62s cubic-bezier(0.7, 0, 0.35, 1);
}

.wave-cover--reveal .wc-layer--front {
  transition-duration: 0.54s;
}

@media (prefers-reduced-motion: reduce) {
  .mnav__glow,
  .mnav__icon {
    transition: none;
  }
  .mnav__wave--back,
  .mnav__wave--front {
    animation: none;
  }
  .wave-cover {
    display: none;
  }
}
</style>
