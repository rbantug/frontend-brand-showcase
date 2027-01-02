import './assets/scss/global.scss'

import App from './App.vue'
import { ViteSSG } from 'vite-ssg'
import { routes } from './router'

export const createApp = ViteSSG(App, {
  routes,
  base: import.meta.env.BASE_URL,
  scrollBehavior: (to, _from, savedPosition) => {
    if (to.hash) {
      return { el: to.hash }
    }
    return savedPosition ?? { top: 0 }
  },
})
