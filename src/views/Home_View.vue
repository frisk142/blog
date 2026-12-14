<template>
  <div class="page-bg">
     <div class="home-layout">
      <div class="row-a">
       <BlogLinecard>
        <div class="profile-wrap">
          <AvatarComponent v-bind="avatarconfig"/>
          <div class="name-Format font-text">
            <h3>{{ ProFile.name }}</h3>
            <p class="small-text font-text">{{ ProFile.title }}</p>
            <div class='link-group'>
             <LinkCard v-bind="biliLInkCardconfig"/>
             <LinkCard v-bind="githubLinkconfig"/>
            </div>
          </div>
         </div>
        </BlogLinecard>
       <musicPlayer/>
      </div>

      <div class="row-b">
       <div class = "ShowImages" @click="goToArticle(currentShowData.md?.slug, 'essay')">
         <BlogLinecard fill style = "padding: 0.25rem; ">
          <div class="img-text-stand">
            <div class="custom-font-text-stand"> 
              {{ currentShowData.md.slug }}
            </div>
          </div>
           <img :src="currentShowData.showImg" alt="ShowImages" class="img-show" :class="{ blurAnim: ShowImgBlur }" />
             <div class="bottom-indicator-wrap">
              <div class="date-badge" v-if="currentShowData.md?.date">
                {{ currentShowData.md.date }}
              </div>
             </div>
              <div class="indicator-dots">
                <span
                 v-for="(item, index) in ShowImg_MdFile_List"
                 :key="index"
                 class="dot"
                 :class="{ active: ShowImgIndex === index }"
                 @click.stop="ShowImgIndex = index"
                >
                </span>
           </div>
         </BlogLinecard>
       </div>

       <div class="row-b-right">
        <div class="blog" @click="goToGallery">
         <BlogLinecard  fill style = "padding: 0.25rem; position: relative">
          <div class="img-text">
            <div class="custom-font-text">
              绘卷
            </div> 
          </div>   
           <img :src="currentBlogData.BlogImg" alt="blog" class="img-show" :class="{ blurAnim: BlogImgBlur }" >
         </BlogLinecard> 
        </div>

       <div class="blogcard"  @click="goToArticle(currentBlogImgMdData.md?.slug, 'tech') ">
        <BlogLinecard fill style="padding: 0.25rem; position: relative">
          <div class="img-text">
            <div class="custom-font-text">
              {{ currentBlogImgMdData.md.slug }}
            </div>
          </div>
            <img :src="currentBlogImgMdData.BlogImgone" alt="blogcard" class="img-show" :class="{ blurAnim: BlogImgMdBlur }">
              <div class="bottom-indicator-wrap">
                <div class="date-badge" v-if="currentBlogImgMdData.md?.date">
                  {{ currentBlogImgMdData.md.date }}
                </div>
              </div>
                <div class="indicator-dots">
                  <span
                  v-for="(item, index) in BlogImgOne_MdFile_List"
                  :key="index"
                  class="dot"
                  :class="{ active: BlogImgOneIndex === index }"
                  @click.stop = "BlogImgOneIndex = index">
                  </span>
                </div>
        </BlogLinecard>
       </div>
      </div>  
    </div>
   </div> 
</div>

</template>


<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';
import AvatarComponent from '../components/Avatar-component.vue'
import BlogLinecard from '../components/Blog-Linecard.vue'
import {ProFile} from '@/config/ProFile.js'
import LinkCard from '@/components/Link-Card.vue'
import MusicPlayer from '@/components/MusicPlayer.vue'
import "../assets/fonts/fonts.css"
import { useRouter } from 'vue-router'
import { ShowImg_MdFile_List, BlogImgOne_MdFile_List, Blog_Img_List,} from '../view_data/home_data.js';

const router = useRouter()

defineOptions({
  name: 'HomeView'
})


const ShowImgIndex = ref(0)
const currentShowData = computed(() => ShowImg_MdFile_List[ShowImgIndex.value] || {})

const BlogImgOneIndex = ref(0)
const currentBlogImgMdData = computed(() => BlogImgOne_MdFile_List[BlogImgOneIndex.value] || {})

const BlogImgIndex = ref(0)
const currentBlogData = computed(() => Blog_Img_List[BlogImgIndex.value] || {})


const ShowImgBlur = ref(false)
const BlogImgBlur = ref(false)
const BlogImgMdBlur = ref(false)

let timer, timer_1, timer_2

onMounted (() => {
  timer = setInterval(() => {
    ShowImgBlur.value = true
    setTimeout(() => {
       ShowImgIndex.value = (ShowImgIndex.value + 1) % ShowImg_MdFile_List.length
        setTimeout(() => {
         ShowImgBlur.value = false
       }, 600)
      }, 400)
    }, 6000)

  timer_1 = setInterval(() => {
    BlogImgBlur.value = true
    setTimeout(() => {
      BlogImgIndex.value = (BlogImgIndex.value + 1) % Blog_Img_List.length
      setTimeout(() => {
        BlogImgBlur.value = false
      }, 600)
    }, 400)
  }, 6500)
  
  timer_2 = setInterval(() => {
    BlogImgMdBlur.value = true
    setTimeout(() => {
      BlogImgOneIndex.value = (BlogImgOneIndex.value + 1 ) % BlogImgOne_MdFile_List.length
      setTimeout(() => {
        BlogImgMdBlur.value = false
      }, 600)
    }, 400)
  },9500)
})

onUnmounted(() => {
  clearInterval(timer)
  clearInterval(timer_1)
  clearInterval(timer_2)
})


const goToArticle = (slug, type) => {
  if (!slug) return
  console.log ("跳转,type的值", type, "slug的值为", slug )
  console.log ("sulg数值",slug)
  router.push({
    name: 'PostDetail',
    params: { slug : slug , type : type}, 

  })
}

const goToGallery = () => {
  console.log ("跳转到绘卷页")
  router.push({
    name: 'GalleryView',
  })
}


console.log ("Showimg:", currentShowData)
console.log ("BlogImg:", currentBlogData)
console.log ("BlogMdone", currentBlogImgMdData)


const avatarconfig = {
  position: 'relative',
  zIndex: '999',
  width: '120px',
  height: '120px',
  bgUrl: ProFile.avatar,
  left: '0px',
  borderRadius: '20px',
}

const biliLInkCardconfig = {
  position: 'relative',
  width: '20px',
  height: '20px',
  iconUrl: '/icon/bilibili.ico',
  to: ProFile.bilibiliUrl,
  target: '_blank',  
  marginRight: '10px',
}

const githubLinkconfig = {
  position: 'relative',
  width: '20px',
  height: '20px',
  iconUrl: '/icon/github.svg',
  to: ProFile.githubUrl,
  target: '_blank'
}

</script>


<style scoped>
 .page-bg{
  background-size: cover;
  width: 100vw;
  min-height: 100vh;
  background-repeat: no-repeat;
  background-attachment: fixed;
 }

 ::-webkit-scrollbar-track{
  background-color: rgba(255,255,255,0.1);
 }

 .home-layout{
  display:flex;
  flex-direction: column;
  gap: 20px;
  padding: 30px 2rem 2rem;
  max-width: 1000px;
  margin: 0 auto;
}
 .row-a{
  display:grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.25rem;
 }

 .row-b{
  display:grid;
  grid-template-areas: 
    "ShowImages . ."
    "ShowImages . .";
  grid-template-columns: 1.35fr 2fr 1fr;
  grid-template-rows: 350px;
  gap: 1.25rem;
 }
 
 .row-b-right{
  display:grid;
  grid-template-columns: 4fr;
  grid-template-areas: 
    "blog"
    "blogcard";
  grid-template-rows: 170px 170px; 
  grid-column: 2 / 4;
  gap: 10px;
 }

 .row-b > * {
  width: 100%;
  height: 100%;
}

 .row-c{
  display:grid;
  grid-template-columns: 1fr 1fr;
 }
 .small-text{
  font-size: 10px;
 }

 .profile-wrap{
  display: flex;
  align-items: center;
  gap: 20px;
 }

  .link-group {
  display: flex;
  align-items: center;
  margin-top: 8px;
 }

 .name-Format{
  display: block;
 }

 .img-show {
  transition: filter 1s ease;
  object-fit: cover;
  width: 100%;
  height: 100%;
  border-radius: 32px;
  cursor: pointer;
  object-fit: cover;
 }

 .img-show.blurAnim {
  filter: blur(10px);
 }

 .img-text {
  position: absolute;
  inset: 0.1rem;
  background: linear-gradient( to right, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 100%);
  border-radius: 32px;
  z-index: 10;
 }

 .img-text-stand {
  position: absolute;
  inset: 0.2rem;
  background: linear-gradient( to top, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 100%);
  border-radius: 32px;
  z-index: 10;
 }

 .custom-font-text {
  font-family: 'ZhouFangRi', sans-serif;
  position: absolute; 
  left: 20px;
  top: 120px;
  font-size: 20px;
 }

 .custom-font-text-stand {
  font-family: 'ZhouFangRi', sans-serif;
  position: absolute; 
  font-size: 20px;
  left: 10px;
  bottom: 20px;
 }

 .font-text {
  font-family: 'ZhouFangRi', sans-serif;
 }

 .indicator-dots {
  position: absolute;
  bottom: 20px;
  right: 24px;
  display: flex;
  align-items: center;
  gap: 8px;
  z-index: 20;
 }

.bottom-indicator-wrap {
  position: absolute;
  bottom: 50px;
  left: 10px;
  display: flex;
  align-items: center;
  gap: 16px;
  z-index: 20;
}

.date-badge {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  color: #00f3ff;
  font-family: 'ZhouFangRi', sans-serif;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 20px;
  border: 1px solid rgba(0, 243, 255, 0.3);
  box-shadow: 0 0 10px rgba(0, 243, 255, 0.2);
  letter-spacing: 1px;
}

 .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.4);
  transition: all 0.4s ease;
  cursor: pointer;
 }

 .dot.active {
  background-color: aquamarine;
  box-shadow: 0 0 10px rgba(0, 243, 255, 0.8);
  width: 20px;
  border-radius: 4px;
 }
 
@media (max-width: 768px) {
  .home-layout { padding: 100px 1rem 1rem; }
  
  .row-a, .row-b, .row-c {
    grid-template-columns: 1fr;
  }

  .row-b {
    grid-template-areas: none;
    grid-template-rows: auto;
  }

  .row-b-right {
    grid-column: auto;
    grid-template-rows: auto; 
    gap: 20px;
  }

  .ShowImages {
    height: 200px; 
  }

  .blog, .blogcard {
    height: 200px; 
  }


  .img-show {
    height: 100%;
    object-fit: cover;
  }

  .custom-font-text {
    top: 150px;
  }

}



</style>

<style>

</style>