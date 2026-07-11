<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Menu, X } from '@lucide/vue'
import { useWindowScroll } from '@vueuse/core'
import { useThemeStore } from '@/stores/theme'
import { setLocale, getLocale } from '@/i18n'

const route = useRoute()
const { t } = useI18n()
const themeStore = useThemeStore()
const { y } = useWindowScroll()

const isMenuOpen = ref(false)

const navItems = computed(() => [
  { to: '/', label: t('nav.home'), name: 'home' },
  { to: '/sobre', label: t('nav.about'), name: 'about' },
  { to: '/pensamentos', label: t('nav.thoughts'), name: 'thoughts' },
  { to: '/contato', label: t('nav.contact'), name: 'contact' },
])

const isScrolled = computed(() => y.value > 20)
const currentLocale = computed(() => getLocale())

function isActive(name: string) {
  if (route.name === name) return true
  return name === 'thoughts' && (route.name === 'nether' || route.name === 'the-end')
}

function toggleLocale() {
  setLocale(currentLocale.value === 'pt-BR' ? 'en' : 'pt-BR')
}

function closeMenu() {
  isMenuOpen.value = false
}
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b [transition-timing-function:var(--ease-out-soft)] transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500"
    :class="
      isScrolled
        ? 'border-border/70 bg-background/70 shadow-[0_1px_20px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-background/60'
        : 'border-transparent bg-transparent'
    "
  >
    <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
      <RouterLink
        to="/"
        class="text-lg font-bold tracking-tight text-foreground transition-colors hover:text-primary"
        @click="closeMenu"
      >
        Perfil
      </RouterLink>

      <nav class="hidden items-center gap-1 md:flex">
        <RouterLink
          v-for="item in navItems"
          :key="item.name"
          :to="item.to"
          class="rounded-lg px-4 py-2 text-sm font-medium transition-colors"
          :class="isActive(item.name) ? 'bg-primary/10 text-primary' : 'text-muted hover:text-foreground'"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="rounded-lg px-2 py-1.5 text-xs font-medium text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
          @click="toggleLocale"
        >
          {{ currentLocale === 'pt-BR' ? 'EN' : 'PT' }}
        </button>

        <button
          type="button"
          class="rounded-lg p-2 text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
          :aria-label="themeStore.isDark ? 'Modo claro' : 'Modo escuro'"
          @click="themeStore.toggle()"
        >
          <span class="text-lg">{{ themeStore.isDark ? '☀️' : '🌙' }}</span>
        </button>

        <button
          type="button"
          class="rounded-lg p-2 text-muted transition-colors hover:bg-surface-elevated hover:text-foreground md:hidden"
          aria-label="Menu"
          @click="isMenuOpen = !isMenuOpen"
        >
          <X v-if="isMenuOpen" :size="20" />
          <Menu v-else :size="20" />
        </button>
      </div>
    </div>

    <nav
      v-if="isMenuOpen"
      class="border-t border-border bg-background px-4 py-4 md:hidden"
      v-motion
      :initial="{ opacity: 0, y: -8 }"
      :enter="{ opacity: 1, y: 0 }"
    >
      <RouterLink
        v-for="item in navItems"
        :key="item.name"
        :to="item.to"
        class="block rounded-lg px-4 py-3 text-sm font-medium transition-colors"
        :class="isActive(item.name) ? 'bg-primary/10 text-primary' : 'text-muted hover:text-foreground'"
        @click="closeMenu"
      >
        {{ item.label }}
      </RouterLink>
    </nav>
  </header>
</template>
