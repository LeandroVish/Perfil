import { defineStore } from 'pinia'
import { computed } from 'vue'
import { profile as profileData } from '@/data/profile'

export const useProfileStore = defineStore('profile', () => {
  const profile = computed(() => profileData)
  const featuredProjects = computed(() => profileData.projects.filter((p) => p.featured))
  const skillsByCategory = computed(() => {
    const grouped = new Map<string, typeof profileData.skills>()

    for (const skill of profileData.skills) {
      const list = grouped.get(skill.category) ?? []
      list.push(skill)
      grouped.set(skill.category, list)
    }

    return grouped
  })

  return { profile, featuredProjects, skillsByCategory }
})
