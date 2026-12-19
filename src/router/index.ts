import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import ProjectView from '@/views/ProjectView.vue'
import AboutView from '@/views/AboutView.vue'
import ArticleView from '@/views/ArticleView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: "Wiesn's Bookshelf", hasHero: true },
    },
    {
      path: '/project',
      name: 'project',
      component: ProjectView,
      meta: { title: "Wiesn's Projects", hasHero: true },
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
      meta: { title: "Wiesn's Bookshelf", hasHero: true },
    },
    {
      path: '/article/:slug',
      name: 'article',
      component: ArticleView,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView,
      meta: { title: "Wiesn's Bookshelf" },
    },
  ],
})

export default router
