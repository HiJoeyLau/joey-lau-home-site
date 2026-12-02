<!--
  文件名：GalleryPhotoCard.vue
  所属模块：空间画廊（模块 02）
  作用：单张照片卡片，点击进入对应房间详情，悬浮时显示房间名与照片说明。
-->
<template>
  <RouterLink :to="`/space/${photo.roomId}`" class="photo-card group">
    <div class="frame ratio-34">
      <img :src="photo.src" :alt="photo.alt" loading="lazy" />
      <div class="veil">
        <div class="w-100">
          <p class="veil-title">{{ photo.roomName }}</p>
          <p class="veil-desc">{{ photo.caption }}</p>
        </div>
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Photo } from '@/types'

defineProps<{
  photo: Photo
}>()
</script>
