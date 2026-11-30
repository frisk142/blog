<template>
   <div class="post-layout">
    <div class="row-a">
     <BlogLinecard v-bind="BlogLinecardconfig">
      <img class="showimg" :src="coverImg" alt="文章封面" v-if="coverImg" />
       <div class="post-detail">
           <h1>{{ title }}</h1>
           <div class="content" v-html="htmlContent"></div>
       </div>
      </BlogLinecard>
      <div class="right-sidebar">
       <MusicPlayer v-bind="musicconfig"/>
       <profileComponent v-bind="profilecardconfig"/>
      </div>
    </div>
   </div>
</template>

<script setup>
import { ref, onMounted, } from 'vue'
import { useRoute } from 'vue-router'
import { getArticleData } from '@/view_data/home_data'
import MarkdownIt from 'markdown-it'
import BlogLinecard from '@/components/Blog-Linecard.vue'
import MusicPlayer from '@/components/MusicPlayer.vue'
import profileComponent from '@/components/profile-component.vue'
import "../assets/fonts/fonts.css"

const route = useRoute()
const md = new MarkdownIt() 

const title = ref('')
const htmlContent = ref('')
const coverImg = ref('')

onMounted(async () => {
    const slug = route.params.slug
    const type = route.params.type

    const article = getArticleData(type, slug)
    console.log ("article", article)

    if (article) {
        htmlContent.value = md.render(article.content)
        title.value = article.slug
        coverImg.value = article.cover
    } else {
        htmlContent.value = '<h1>文章不存在</h1>'
    }

})

const BlogLinecardconfig = {
    position: 'relative',
    hoverable: false,
    margin: "0 auto",
    padding: "0"
}

const musicconfig = {
    width: '100%'
}

const profilecardconfig = {
    width: "400px",
    height: "400px" ,

}

console.log ("当前slug:", route.params.slug)
console.log ("当前type:", route.params.type)


</script>

<style scoped>

.post-layout { 
  display:flex;
  flex-direction: column;
  gap: 20px;
  padding: 30px 2rem 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.row-a {
    display: grid;
    align-items: start;
    grid-template-columns: minmax(0, 900px) 400px;
    gap: 2rem;
    justify-content:  center;
    align-items: start;
    margin-top: 2rem;
}

.showimg {
    width: 100%;
    max-width: 100%;
    height: 400px;
    object-fit: cover;
    border-radius: 32px 32px 0 0;
}

 .scrollable {
  overflow-y: auto;
  height: 100%; 
  width: 100%;
  padding-bottom: 60px;
 }


.post-detail {
    max-width: 800px;
    word-wrap: break-word;
    overflow-wrap: break-word;
    margin: 0 auto;
    color: rgba(0, 0, 0, 0.9);
    line-height: 1.8;
    padding: 2rem 1.5rem;
}

.content :deep(h1),
.content :deep(h2){
    border-bottom: 1px solid rgba(255,255,255,0.2);
    padding-bottom: 0.5rem;
}

.content :deep(code){
    background-color: rgba(255,255,255,0.1);
    padding: 2px 6px;
    border-radius: 4px;
}

.right-sidebar {
    display: flex;
    position: sticky;
    align-self: start;
    flex-direction: column;
    top: 100px;
    gap: 40px;
}

.font-tetx {
    font-family: 'ZhouFangRi', sans-serif;
}

@media (max-width: 1000px) {
    .post-layout{ padding: 100px 1rem 1rem; }
    .row-a{grid-template-columns: 1fr;
    place-items: center;
}
    
}




</style>