import './assets/scss/global.scss'

import App from './App.vue'
import { ViteSSG } from 'vite-ssg'
import { routes, vueRouter } from './router'

export const createApp = ViteSSG(
  App,
  { routes, base: import.meta.env.BASE_URL },
  ({ app, router, routes, initialState }) => {
    vueRouter({ router })
  },
)
