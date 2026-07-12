<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import MobileNav from '@/components/layout/MobileNav.vue'
import LiveBackground from '@/components/visual/LiveBackground.vue'
import MouseGlow from '@/components/visual/MouseGlow.vue'

const route = useRoute()

const activeTheme = computed(() => {
  const theme = route.meta.theme
  return typeof theme === 'string' ? theme : 'default'
})

const themeClass = computed(() =>
  activeTheme.value !== 'default' ? `theme-${activeTheme.value}` : '',
)

// Fundo vivo + glow só no tema padrão (preserva a identidade das rotas temáticas).
const showAmbient = computed(() => activeTheme.value === 'default')
</script>

<template>
  <div class="themed-root flex min-h-dvh flex-col bg-background font-sans text-foreground" :class="themeClass">
    <template v-if="showAmbient">
      <LiveBackground />
      <MouseGlow />
    </template>
    <AppHeader />
    <main class="flex-1">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
    <AppFooter class="pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0" />
    <MobileNav />
  </div>
</template>

<style scoped>
.page-enter-active {
  transition:
    opacity 0.4s ease,
    transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.page-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(10px) scale(0.995);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(0.997);
}

@media (prefers-reduced-motion: reduce) {
  .page-enter-active,
  .page-leave-active {
    transition: opacity 0.2s ease;
  }

  .page-enter-from,
  .page-leave-to {
    transform: none;
  }
}
</style>
