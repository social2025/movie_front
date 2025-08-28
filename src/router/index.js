import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import HomePage from '../views/HomePage.vue'
import MoviePage from '../views/MoviePage.vue'
import MovieDetail from '../views/MovieDetail.vue'
import WatchPage from '../views/WatchPage.vue'
import CategoryPage from '../views/CategoryPage.vue'
import NotFoundPage from '../views/NotFound.vue'
import SigninPage from '../views/auth/SigninPage.vue'
import SignupPage from '../views/auth/SignupPage.vue'

// Admin imports
import AdminLogin from '../views/admin/AdminLogin.vue'
import AdminDashboard from '../views/admin/AdminDashboard.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage
    },
    {
      path: '/movies',
      name: 'movie',
      component: MoviePage,
    },
    {
      path: '/movie/:id',
      name: 'movieDetail',
      component: MovieDetail,
      props: true
    },
    {
      path: '/watch/:id',
      name: 'watch',
      component: WatchPage,
      props: true
    },
    {
      path: '/categories',
      name: 'category',
      component: CategoryPage,
    },
    {
      path: '/signin',
      name: 'signin',
      component: SigninPage
    },
    {
      path: '/signup',
      name: 'signup',
      component: SignupPage
    },
    // Admin Routes
    {
      path: '/admin/login',
      name: 'admin-login',
      redirect: '/signin' // Redirect to unified login
    },
    {
      path: '/admin/dashboard',
      name: 'admin-dashboard',
      component: AdminDashboard,
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundPage
    }
  ],
})

// Route guards
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  // Check if route requires authentication
  if (to.meta.requiresAuth) {
    if (!authStore.isAuthenticated) {
      // Redirect to unified login page
      next('/signin')
      return
    }
    
    // Check if route requires admin privileges
    if (to.meta.requiresAdmin) {
      if (!authStore.isAdmin) {
        // Redirect to unified signin page with message
        next('/signin')
        return
      }
    }
  }
  
  // Allow navigation
  next()
})

export default router
