import { createWebHashHistory, createRouter } from 'vue-router'

import StartView from './views/StartView.vue'

const routes = [
  { path: '/', component: StartView },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router