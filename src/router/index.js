import { createRouter, createWebHistory } from 'vue-router'
import { ref } from 'vue'
import HomeView from '@/views/Home_View.vue'

export const isRouteLoading = ref(false)
let loadingtimer = null

const routes = [
  { path: '/',
    name: 'HomeView',
    component: HomeView
  },

  { path: '/about',
    name: 'AboutView',
    component: () => import('@/views/About_View.vue')
  },

  { path: '/test', 
    name: 'Testviews',
    component: () => import('@/views/Test_view.vue')
  },

  { path: '/postdata',
    name: 'PostdataView', 
    component: () => import('@/views/Postdata_View.vue')
  },

  { path: '/posts/:type/:slug',
    name: 'PostDetail',
    component: () => import('@/views/Postdata_View.vue')
  },

  { path: '/gallery',
    name: 'GalleryView',
    component: () => import('@/views/Gallery_View.vue')
  },

  { path: '/gallery/:id',
    name: 'Gallerydetail',
    component: () => import('@/views/Gallerydetail_view.vue')
  },

  { path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound_view.vue')

  },

  {
    path: '/ArticleList',
    name: 'ArticleList',
    component: () => import("@/views/ArticleList_view.vue")
  }

]
const router = createRouter({
  history: createWebHistory(),
  routes 
})


router.beforeEach((to, from, next) => {
  if (loadingtimer) clearTimeout (loadingtimer)
  isRouteLoading.value = true
  setTimeout(() => {
    next()
  },50)
})

router.afterEach(() => {
  loadingtimer = setTimeout (() => {
    isRouteLoading.value = false
  },600)
})

router.onError(() => {
  isRouteLoading.value = false
})

export default router
