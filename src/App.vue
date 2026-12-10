<template> 
 <BackgroundFx/>
  <div class="app-container">
   <Teleport to="body">
    <transition name="fade">
      <div v-if="isRouteLoading" class="global-loading">
        <div class="loader"></div>
        <div class="loading-text">正在沉入海底...</div>
      </div>
    </transition>
   </Teleport>


   <div class="app-wrap">
     <nav
     :class="{ visible: isVisible }">
       <router-link to = "/">首页</router-link>
       <router-link to = "/about">关于</router-link>
       <router-link to = "/ArticleList">文章</router-link>
     </nav>
    
     <router-view v-slot="{ Component }">
       <transition name="fade-slide" mode="out-in">
        <keep-alive include="HomeView">
          <component :is="Component" />
        </keep-alive>
       </transition>
     </router-view>
   </div>
  </div>
</template>

<script setup>
import {ref, onMounted, onUnmounted} from 'vue'
import BackgroundFx from './components/BackgroundFx.vue'
import { isRouteLoading } from './router/index.js'

const isVisible = ref(true)

let lastScrollTop = 0

const handleScroll = () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop

  if (scrollTop <= 10) {
    isVisible.value = true
    lastScrollTop = scrollTop
    return
  }

  if (scrollTop > lastScrollTop) {
    isVisible.value = false
  } else {
    isVisible.value = true
  }
  lastScrollTop = scrollTop
}

onMounted(() => {
  window.addEventListener("scroll", handleScroll)
})

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll)
})


</script>

<style>
*{
  margin: 0; 
  padding: 0;
  box-sizing: border-box;
}

.app-container {
  /* height: 100vh;
  overflow-y: auto; */
  min-height: 100vh;
}

::-webkit-scrollbar{
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track{
  background: transparent;
}

::-webkit-scrollbar-thumb{
  background: rgba(255, 255, 255, 0.3);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.6);
}

html, body{
  position: relative;
  height: 100%; 
  background: url(/images/Home_View.jpg) center/cover no-repeat fixed;
}

.app-wrap {
  display: flex;
  flex-direction: column;
  min-height: 100vh; 
}

.app-wrap::before{
  content: '';
  position: fixed;
  inset: 0;
  background: rgba(8, 8, 8, 0.356);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

nav {
  padding: 2rem;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  z-index: 999;
  flex-shrink: 0;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  transform: translateY(-100%);
  transition: transform 0.3s ease-in-out;
}

nav a{
  color: rgba(255, 255, 255, 0.9);
  margin: 0 0.5rem;
  text-decoration: none;
}

.app-wrap > :nth-child(2) {
  flex: 1;
}

nav.visible {
  transform: translateY(0);
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s ease;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}


.global-loading {
  position: fixed;
  inset: 0;
  z-index: 99999;
  background: rgba(10, 10, 15, 0.85);
  backdrop-filter: blur(10px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
}

.loading-text {
  color: #00f3ff;
  font-family: "ZhouFangRi", sans-serif;
  letter-spacing: 2px;
  font-size: 16px;
  text-shadow: 0 0 10px rgba(0, 243, 255, 0.5);
}


.loader {
  width: 50px;
  height: 50px;
  border: 3px solid rgba(0, 243, 255, 0.3);
  border-top-color: #00f3ff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  box-shadow: 0 0 15px rgba(0, 243, 255, 0.5);
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}


.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}


*{
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
}
</style>