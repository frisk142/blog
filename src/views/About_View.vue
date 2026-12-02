<template>
  <BlogCard class="about-card">
    <div class="images">
      <img :src="ProFile.Profile_img" alt="About Image">
    </div>
    <div class="card-text">
      {{ ProFile.name }}
    </div>
  </BlogCard>
</template>

<script setup>
import BlogCard from '../components/Blog-Card.vue';
import { ProFile } from '@/config/ProFile.js';
import markdownIt from 'markdown-it';
import "../assets/fonts/fonts.css"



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