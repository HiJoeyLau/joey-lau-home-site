<!--
  模块 01 · 站点框架
  模块职责：左侧栏品牌展示与全站导航，底部提供联系方式与版权信息。
  状态来源：Vuex site（info / nav / contacts）
  布局策略：顶部导航吸顶，底部信息吸附视口底部。

  文件名：SiteRail.vue
  文件作用：渲染 Logo、姓名、简介、主导航、社交链接与版权行。
-->
<template>
  <aside class="rail">
    <div class="rail-top">
      <RouterLink to="/" class="rail-brand" aria-label="返回空间首页">
        <img
          :src="logo"
          :srcset="`${logo} 1x, ${logo2x} 2x`"
          width="63"
          height="40"
          alt="Joey Lau"
        />
      </RouterLink>

      <div class="rail-brand-text">
        <p class="rail-name">{{ info.name }}</p>
        <p class="rail-tagline">{{ info.tagline }}</p>
      </div>

      <p class="rail-intro">
        <span v-for="(line, index) in info.intro" :key="line">
          {{ line }}<br v-if="index < info.intro.length - 1" />
        </span>
      </p>

      <nav class="rail-nav" aria-label="主导航">
        <RouterLink
          v-for="item in nav"
          :key="item.key"
          :to="item.to"
          class="rail-link"
          :class="{ 'is-active': isActive(item) }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>
    </div>

    <div class="rail-foot">
      <div class="rail-links">
        <a
          v-for="link in contacts"
          :key="link.label"
          :href="link.href"
          :target="link.href.startsWith('mailto') ? undefined : '_blank'"
          :rel="link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'"
        >
          {{ link.label }}
        </a>
      </div>
      <p class="rail-copy">{{ info.copyright }}</p>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from 'vuex'
import type { RootState } from '@/store'
import type { NavItem } from '@/types'
import { imageUrl } from '@/utils/assets'

const store = useStore<RootState>()
const route = useRoute()

const info = computed(() => store.state.site.info)
const nav = computed(() => store.state.site.nav)
const contacts = computed(() => store.state.site.contacts)

const logo = imageUrl('joey-lau-logo.png')
const logo2x = imageUrl('joey-lau-logo@2x.png')

/** 空间导航在首页与房间详情页都保持高亮 */
const isActive = (item: NavItem): boolean => {
  if (item.to === '/') {
    return route.path === '/' || route.path.startsWith('/space/')
  }
  return route.path.startsWith(item.to)
}
</script>
