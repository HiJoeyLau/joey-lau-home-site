<!--
  模块 01 · 站点框架
  模块职责：提供全站左右分栏骨架，左侧为固定信息栏，右侧渲染路由页面。
  组成文件：AppShell、SiteRail、styles/main.scss
  页面策略：顶部导航吸顶，底部版权行吸附视口底部，并与页面页脚对齐。

  文件名：AppShell.vue
  文件作用：全局页面骨架，承载 SiteRail 与 RouterView。
-->
<template>
  <div class="shell">
    <SiteRail />
    <main class="main">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import SiteRail from './SiteRail.vue'
</script>
