import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
      meta: {
        title: 'Главная - Успешный проект',
        description: 'IT и SEO услуги для вашего бизнеса'
      }
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('@/views/Projects.vue'),
      meta: {
        title: 'Наши проекты - Успешный проект',
        description: 'Портфолио выполненных проектов'
      }
    },
    {
      path: '/projects/:id',
      name: 'project-detail',
      component: () => import('@/views/ProjectDetail.vue'),
      meta: {
        title: 'Проект - Успешный проект'
      }
    },
    {
      path: '/blog',
      name: 'blog',
      component: () => import('@/views/Blog.vue'),
      meta: {
        title: 'Блог - Успешный проект',
        description: 'Статьи и новости о IT и SEO'
      }
    },
    {
      path: '/blog/:slug',
      name: 'blog-post',
      component: () => import('@/views/BlogPost.vue'),
      meta: {
        title: 'Статья - Успешный проект'
      }
    },
    {
      path: '/faq',
      name: 'faq',
      component: () => import('@/views/Faq.vue'),
      meta: {
        title: 'FAQ - Успешный проект',
        description: 'Часто задаваемые вопросы'
      }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFound.vue'),
      meta: {
        title: 'Страница не найдена - Успешный проект'
      }
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Update title on route change
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'Успешный проект'

  // Update meta description
  const description = document.querySelector('meta[name="description"]')
  if (description && to.meta.description) {
    description.setAttribute('content', to.meta.description)
  }

  next()
})

export default router
