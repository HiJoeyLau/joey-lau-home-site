<!--
  文件名：PageFooter.vue
  所属模块：公共组件
  作用：页面底部的发丝线横条：左侧说明文字，右侧跳转链接与箭头。
-->
<template>
  <footer class="page-footer">
    <p>{{ text }}</p>
    <RouterLink :to="to">
      {{ linkText }}
      <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
    </RouterLink>
  </footer>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'

defineProps<{
  text: string
  to: string
  linkText: string
}>()
</script>
