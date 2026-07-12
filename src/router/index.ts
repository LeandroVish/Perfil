import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from '@/layouts/DefaultLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0, behavior: 'smooth' }
  },
  routes: [
    {
      path: '/',
      component: DefaultLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('@/pages/HomePage.vue'),
          meta: { title: 'Início', theme: 'default' },
        },
        {
          path: 'sobre',
          name: 'about',
          component: () => import('@/pages/AboutPage.vue'),
          meta: { title: 'Sobre', theme: 'default' },
        },
        {
          path: 'pensamentos',
          name: 'thoughts',
          component: () => import('@/pages/ThoughtsPage.vue'),
          meta: { title: 'Pensamentos', theme: 'minecraft' },
        },
        {
          path: 'pensamentos/nether',
          name: 'nether',
          component: () => import('@/pages/NetherPage.vue'),
          meta: { title: 'Nether', theme: 'nether' },
        },
        {
          path: 'pensamentos/the-end',
          name: 'the-end',
          component: () => import('@/pages/EndPage.vue'),
          meta: { title: 'The End', theme: 'end' },
        },
        {
          path: 'contato',
          name: 'contact',
          component: () => import('@/pages/ContactPage.vue'),
          meta: { title: 'Contato', theme: 'default' },
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/pages/NotFoundPage.vue'),
      meta: { title: '404', theme: 'default' },
    },
  ],
})

router.afterEach((to) => {
  const title = typeof to.meta.title === 'string' ? to.meta.title : 'Portfólio'
  document.title = `${title} | Portfólio`
})

export default router
