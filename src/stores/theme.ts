import { defineStore } from 'pinia'
import { usePreferredDark, useStorage } from '@vueuse/core'
import { computed, watch } from 'vue'

type Mode = 'light' | 'dark' | 'system'

export const useThemeStore = defineStore('theme', () => {
  const preferredDark = usePreferredDark()
  const mode = useStorage<Mode>('theme-preference', 'system')

  const isDark = computed(() =>
    mode.value === 'system' ? preferredDark.value : mode.value === 'dark',
  )

  // Aplica a classe imediatamente e mantém sincronizada com a escolha salva.
  watch(
    isDark,
    (dark) => {
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('dark', dark)
      }
    },
    { immediate: true },
  )

  function setMode(value: Mode) {
    mode.value = value
  }

  function toggle() {
    setMode(isDark.value ? 'light' : 'dark')
  }

  return { isDark, mode, setMode, toggle }
})
