<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

const emit = defineEmits<{ reveal: []; finish: [] }>()

const cover = ref(false)
const lift = ref(false)
const reduce =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const timers: ReturnType<typeof setTimeout>[] = []
const schedule = (fn: () => void, ms: number) => timers.push(setTimeout(fn, ms))

onMounted(async () => {
  if (reduce) {
    emit('reveal')
    schedule(() => emit('finish'), 200)
    return
  }

  // 1) Onda sobe de baixo até cobrir tudo.
  await nextTick()
  requestAnimationFrame(() => (cover.value = true))

  // 2) Painel sobe revelando o site.
  schedule(() => {
    lift.value = true
    emit('reveal')
  }, 2100)

  // 3) Fim.
  schedule(() => emit('finish'), 3700)
})

onBeforeUnmount(() => timers.forEach(clearTimeout))
</script>

<template>
  <div
    class="intro"
    :class="{ 'intro--cover': cover, 'intro--lift': lift, 'intro--reduce': reduce }"
    aria-hidden="true"
  >
    <div class="intro__panel">
      <!-- Crista da onda que lidera a subida -->
      <svg class="intro__wave" viewBox="0 0 1440 130" preserveAspectRatio="none">
        <path
          fill="#05060a"
          d="M0,70 C220,110 420,20 720,55 C1000,88 1220,18 1440,60 L1440,130 L0,130 Z"
        />
      </svg>

      <div class="intro__logo">
        <span class="intro__brand">Portfólio</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.intro {
  position: fixed;
  inset: 0;
  z-index: 90;
  overflow: hidden;
  pointer-events: auto;
}

/* Painel escuro: começa abaixo da tela, sobe cobrindo, depois sai por cima */
.intro__panel {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: #05060a;
  transform: translateY(100%);
  transition: transform 1.7s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.intro--cover .intro__panel {
  transform: translateY(0);
}

.intro--lift .intro__panel {
  transform: translateY(-135%);
}

/* Onda no topo do painel (a crista que aparece primeiro na subida) */
.intro__wave {
  position: absolute;
  left: 0;
  bottom: 100%;
  width: 100%;
  height: clamp(60px, 11vh, 120px);
  margin-bottom: -1px;
}

/* Marca: fade + leve escala quando o painel cobre a tela */
.intro__logo {
  opacity: 0;
  transform: translateY(10px) scale(0.96);
  transition:
    opacity 0.9s ease 0.55s,
    transform 1s cubic-bezier(0.22, 1, 0.36, 1) 0.55s;
  will-change: transform, opacity;
}

.intro--cover .intro__logo {
  opacity: 1;
  transform: none;
}

.intro__brand {
  font-size: clamp(2.25rem, 8vw, 4rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  background: linear-gradient(120deg, var(--color-primary), var(--color-accent));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* Movimento reduzido: sem transições de transform */
.intro--reduce .intro__panel {
  transform: translateY(0);
  transition: none;
}

.intro--reduce .intro__logo {
  opacity: 1;
  transform: none;
  transition: none;
}

@media (prefers-reduced-motion: reduce) {
  .intro__panel,
  .intro__logo {
    transition: none;
  }
}
</style>
