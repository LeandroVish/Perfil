import { defineStore } from 'pinia'
import { computed, reactive, watch } from 'vue'
import { getProfile } from '@/data/profile'
import type { Profile } from '@/types/profile'
import { i18n } from '@/i18n'

export const useProfileStore = defineStore('profile', () => {
  const locale = i18n.global.locale

  // Mesmo objeto reativo sempre: atualizamos os campos no lugar ao trocar o
  // idioma, mantendo a reatividade mesmo quando o componente faz destructuring.
  // Clonamos para não mutar os objetos-fonte em data/profile.ts.
  const clone = (value: string) =>
    structuredClone(getProfile(value)) as Profile

  const profile = reactive<Profile>(clone(locale.value))

  watch(locale, (value) => {
    Object.assign(profile, clone(value))
  })

  const featuredProjects = computed(() => profile.projects.filter((p) => p.featured))
  const skillsByCategory = computed(() => {
    const grouped = new Map<string, Profile['skills']>()

    for (const skill of profile.skills) {
      const list = grouped.get(skill.category) ?? []
      list.push(skill)
      grouped.set(skill.category, list)
    }

    return grouped
  })

  return { profile, featuredProjects, skillsByCategory }
})
