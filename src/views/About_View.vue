<template>
  <BlogCard class="about-card">
    <div class="images">
      <img :src="ProFile.Profile_img" alt="About Image">
    </div>

    <div class="avatar">
      <img :src="ProFile.avatar" alt="Avatar Image">
    </div>

    <div class="content-wrapper">
      <div v-html="htmlContent" class="md-text"></div>
    </div>
  </BlogCard>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import BlogCard from '../components/Blog-Card.vue';
import { profilePosts } from '@/view_data/profile_data.js';
import { useMarkdown } from '@/composables/useMarkdown.js';
import { ProFile } from '@/config/ProFile.js';
import "../assets/fonts/fonts.css"

const rawContent = computed(() => {
  return profilePosts[0].md|| '';
});

const htmlContent = useMarkdown(rawContent);

</script>


<style scoped>
.about-card {
  display: grid;
  position: relative;
  grid-template-rows: 240px 1fr;
  height: 400px;
  width: 100%;
  border-radius: 20px;
  overflow: hidden;
  padding: 0px;
}

.images {
  height: 100%;
  width: 100%;
}

.images img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border-radius: 10px;
  
}

.avatar {
  position: absolute;
  height: 100px;
  width: 100px;
  top: 190px;
  left: 20px;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border-radius: 50%;
}

.content-wrapper {
  font-family: "ZhouFangRi", sans-serif;
  padding: 24px;
  overflow: auto;
  min-height: 0px;
  flex-direction: column;
}

.name-text {
  font-size: 20px;
  margin-bottom: 12px;
}

.md-text {
  padding-top: 60px;
  text-align: left;
  font-size: 14px;
}

.md-text :deep(p) {
  margin: 16px 0;
  color: rgba(255, 255, 255, 0.8);
}

.md-text :deep(li) {
  margin-bottom: 8px;
}

.md-text :deep(ul) {
  margin: 16px 0;
}
</style>