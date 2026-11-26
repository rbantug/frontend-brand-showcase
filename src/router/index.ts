import type { RouteRecordRaw, Router } from 'vue-router'

import CreationsPage from '@/pages/creations/CreationsPage.vue'
import ProductDetailPage from '@/pages/creations/ProductDetailPage.vue'
import ContactPage from '@/pages/contact/ContactPage.vue'
import PrivacyPage from '@/pages/privacy/PrivacyPage.vue'
import HomePage from '@/pages/home/HomePage.vue'
import NotFoundPage from '@/pages/NotFoundPage.vue'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/creations', name: 'creations', component: CreationsPage },
  { path: '/creations/:slug', name: 'product-detail', component: ProductDetailPage },
  { path: '/contact', name: 'contact', component: ContactPage },
  { path: '/privacy', name: 'privacy', component: PrivacyPage },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundPage },
]

interface Param {
  router: Router
}

function vueRouter({ router }: Param) {
}

export { routes, vueRouter }
