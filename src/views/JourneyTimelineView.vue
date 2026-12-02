<!--
  模块 05 · 经历时间线
  模块职责：按时间倒序展示从拿到钥匙到现在的关键节点。
  入口路由：/journey
  状态来源：Vuex journey（sortedEntries）
  数据来源：src/data/journey.ts
  组成文件：本视图、PageFooter

  文件名：JourneyTimelineView.vue
  文件作用：经历页，负责时间线列表与页尾跳转。
-->
<template>
  <div class="view rise">
    <div>
      <p class="label">Journey</p>
      <p class="journey-intro">
        一套房子，从拿到钥匙到现在。<br />
        只记几个真正改变了生活的节点。
      </p>
    </div>

    <div class="journey-list">
      <div v-for="entry in entries" :key="entry.id" class="journey-row rise">
        <span class="journey-dash"></span>
        <span class="journey-title">{{ entry.title }}</span>
        <span class="journey-date mono">{{ entry.date }}</span>
      </div>
    </div>

    <div class="tail-gap"></div>

    <PageFooter
      text="中间的细节，都在照片里。"
      to="/"
      link-text="回到空间"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import type { RootState } from '@/store'
import type { JourneyEntry } from '@/types'
import PageFooter from '@/components/common/PageFooter.vue'

const store = useStore<RootState>()
const entries = computed<JourneyEntry[]>(() => store.getters['journey/sortedEntries'] as JourneyEntry[])
</script>

<style scoped>
.journey-intro {
  max-width: 420px;
  margin-top: 12px;
  font-size: 13px;
  line-height: 1.9;
  color: var(--ink2);
}
</style>
