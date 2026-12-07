<template>
  <div class="page">
    <gallery-cover
    v-for="album in galleryAlbums"
    :key="album.id"
    :images="album.coverImages"
    :title="album.title"
    :desc="album.desc"
    width="600px"
    height="500px"
    padding="60px"
    @click="goToDetail(album)" 
    />
  </div>
</template>

<script setup>
import GalleryCover from '@/components/GalleryCover.vue';
import { galleryAlbums } from '@/view_data/gallery_data';
import { useRouter } from 'vue-router';

const router = useRouter()

defineOptions({
  name: 'TestView'
});

const goToDetail = (album) =>{
  console.log("gotoDatail已触发")
  router.push({
    name: 'Gallerydetail',
    params: { id: album.id }
  })
}

</script>


<style scoped>
.page {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); 
  gap: 20px;
  padding: 20px;
  width: 100vw;
  min-height: 100vh;
}

.frame {
  background-color: rgba(255, 255, 255, 1);
  padding: 6px;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

.frame-img {
  display: block;
  width: 100%;
  aspect-ratio: 4/5;
  object-fit: cover;
  border-radius: 5px;
}

</style>