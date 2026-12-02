<!--
  文件名：PhotoFrame.vue
  所属模块：公共组件
  作用：统一的 3:4 图片框，负责圆角裁切、懒加载与悬浮缩放。
-->
<template>
  <div class="frame" :style="{ aspectRatio: ratio }">
    <img :src="src" :alt="alt" :loading="loading" />
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    src: string
    alt: string
    ratio?: string
    loading?: 'lazy' | 'eager'
  }>(),
  {
    ratio: '3 / 4',
    loading: 'lazy'
  }
)
</script>
