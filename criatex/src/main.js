import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './style.css'

import { asset } from './utils/asset'

// Импорт компонентов страниц
import Home from './views/Home.vue'
import Services from './views/Services.vue'
import Portfolio from './views/Portfolio.vue'
import Contact from './views/Contact.vue'
import FAQ from './views/FAQ.vue'
import Works from './views/Works.vue'

// Создание роутера
const router = createRouter({
  history: createWebHistory('/criatex-site/'),
  routes: [
    { path: '/', component: Home },
    { path: '/services', component: Services },
    { path: '/portfolio', component: Portfolio },
    { path: '/contact', component: Contact },
    { path: '/faq', component: FAQ },
    { path: '/works', component: Works }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

// Создание приложения
const app = createApp(App)
app.config.globalProperties.$asset = asset
app.use(router)
app.mount('#app') 