<template>
   <div class="profile" :style="dynamicStyle">
    <BlogLinecard>
     <div class="wrap">
      <AvatarComponent v-bind="avatarconfig" />
      <div class="font-text">
         {{ ProFile.name }}
      </div>
      <LinkCard v-bind="biliLInkCardconfig"/>
      <LinkCard v-bind="githubLinkconfig"/>
     </div>
    </BlogLinecard>
    </div>
</template>

<script setup>
import AvatarComponent from './Avatar-component.vue';
import BlogLinecard from './Blog-Linecard.vue';
import { computed } from 'vue';
import { ProFile } from '@/config/ProFile.js';
import LinkCard from './Link-Card.vue';
import "../assets/fonts/fonts.css"

const props = defineProps({
    position: {type: String, default: 'static'},
    top: {type: String, default: 'auto'},
    left: {type: String, default: 'auto'},
    right: {type: String, default: 'auto'},
    bottom: {type: String, default: 'auto'},
    zIndex: {type: String, default: 'auto'},
    bgUrl: {type: String, default: ''},
    width: {type: String, default: '200px'},
    height: {type: String, default: '200px'},
    borderRadius: {type: String, default: '20px'}

})

const dynamicStyle = computed (() => ({
    position: props.position,
    top: props.top, 
    left: props.left,
    right: props.right,
    bottom: props.bottom,
    zIndex: props.zIndex,
    width: props.width,
    height: props.height,
    backgroundImage: props.bgUrl ? `url(${props.bgUrl})` : 'url(/image/my.jpg)',
    backgroundSize: 'contain',
    backgroundPosition: "center",
    backgroundRepeat: 'no-repeat',
    borderRadius: props.borderRadius,

}))



const avatarconfig = {
    width: '50px',
    height: '50px',
    bgUrl: ProFile.avatar,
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
 .wrap {
   display: flex;
   align-items: center;
   gap: 20px;
 }

 .font-text {
   font-family: "ZhouFangRi", sans-serif;
}

 .profile {
  width: 100%;
  height: 100%;
 }

</style>