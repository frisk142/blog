<template>
  <BlogCard class="about-card">
    <div class="images">
      <img :src="ProFile.Profile_img" alt="About Image">
    </div>
    <div class="card-text">
      {{ ProFile.name }}
    </div>
    <html v-html="htmlContent"></html>
  </BlogCard>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import BlogCard from '../components/Blog-Card.vue';
import { profilePosts } from '@/view_data/profile_data.js';
import { useMarkdown } from '@/composables/useMarkdown.js';
import { ProFile } from '@/config/ProFile.js';
import "../assets/fonts/fonts.css"

const profilePostsData = profilePosts;

const title = computed(() => {
  return profilePosts[0].slug || '未知文章';
});

const rawContent = computed(() => {
  return profilePosts[0].md|| '';
});

const htmlContent = useMarkdown(rawContent);

</script>


<style scoped>
.about-card {
  display: grid;
  height: 400px;
  width: 100%;
  border-radius: 20px;
  overflow: hidden;
  padding: 0px;
}

.images {
  height: 60%;
  width: 100%;
}

.images img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border-radius: 10px;
}

.card-text {
  font-family: "ZhouFangRi", sans-serif;
  padding: 24px;
  overflow: auto;
  color: #fcfcfc;
  display: flex;
  flex-direction: column;
  justify-content: center;

}
</style>