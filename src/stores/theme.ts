import { defineStore } from 'pinia'
import { useDark, usePreferredDark, useStorage } from '@vueuse/core'
import { computed } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  const preferredDark = usePreferredDark()
  const stored = useStorage<'light' | 'dark' | 'system'>('theme-preference', 'system')

  const isDark = useDark({
    selector: 'html',
    attribute: 'class',
    valueDark: 'dark',
    valueLight: '',
    storageKey: null,
    initialValue: preferredDark.value ? 'dark' : 'light',
  })

  const mode = computed(() => stored.value)

  function setMode(value: 'light' | 'dark' | 'system') {
    stored.value = value

    if (value === 'system') {
      isDark.value = preferredDark.value
      return
    }

    isDark.value = value === 'dark'
  }

  function toggle() {
    setMode(isDark.value ? 'light' : 'dark')
  }

  return { isDark, mode, setMode, toggle }
})
