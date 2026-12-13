<template>
     <div class="article-list-page">
    <div class="page-header">
      <h1 class="font-text">文章归档</h1>
      <p>所有随笔、技术复盘与碎碎念。</p>
    </div>
    <div class="article-grid">
      <div 
        v-for="article in AllArticles" 
        :key="article.slug"
        class="article-card"
        @click="goToDetail(article)"
      >
        <div class="cover">
          <img :src="article.cover" alt="cover" v-if="article.cover">
          <div class="date-badge">{{ article.date }}</div>
        </div>
        <div class="info">
          <h2>{{ article.slug }}</h2>
          <p class="type-tag">{{ article.type === 'posts, posts-2' ? '随笔' : '技术' }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { AllArticles } from '@/view_data/home_data';
import { useRouter } from 'vue-router';

const router = useRouter()

const goToDetail = (article) => {
    router.push({
        name: 'PostDetail',
        params: { slug: article.slug, type: article.type }
    })
}
</script>

<style scoped>
article-list-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 100px 20px 40px;
  color: #fff;
}

.page-header {
  text-align: center;
  margin-bottom: 50px;
}
.page-header h1 {
  font-size: 2.5rem;
  color: #00f3ff;
  margin-bottom: 10px;
}
.page-header p {
  color: rgba(255, 255, 255, 0.6);
}

.article-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  padding-left: 60px;
  gap: 30px;
}

.article-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.article-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 10px 30px rgba(0, 243, 255, 0.2);
  border-color: rgba(0, 243, 255, 0.5);
}

.cover {
  position: relative;
  height: 200px;
}
.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.date-badge {
  position: absolute;
  bottom: 10px;
  right: 10px;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  color: #00f3ff;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  border: 1px solid rgba(0, 243, 255, 0.3);
}

.info {
  padding: 20px;
}
.info h2 {
  font-size: 1.2rem;
  margin-bottom: 10px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.type-tag {
  display: inline-block;
  font-size: 12px;
  background: rgba(255, 255, 255, 0.1);
  padding: 2px 8px;
  border-radius: 8px;
}

</style>

