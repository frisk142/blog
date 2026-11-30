<template>
  <BlogCard>
    <div class="font-text">
      {{ ProFile.name }}
    </div>
  </BlogCard>
</template>

<script setup>
import BlogCard from '../components/Blog-Card.vue';
import { ProFile } from '@/config/ProFile.js';
import "../assets/fonts/fonts.css"

const BlogCardconfig = {
  width: "",
  height: '',

}
</script>

<style scoped>



.font-text {
  font-family: "ZhouFangRi", sans-serif;
}
</style>