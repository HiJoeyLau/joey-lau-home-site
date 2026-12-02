<!--
  模块 03 · 房间详情
  模块职责：按房间 id 展示客厅、餐厅、厨房、书房的图文详情与上一间 / 下一间导航。
  入口路由：/space/:id
  状态来源：Vuex rooms（getRoomById）
  数据来源：src/data/rooms.ts
  组成文件：本视图、PhotoFrame、QuoteBlock、PageFooter

  文件名：RoomDetailView.vue
  文件作用：房间详情页，负责主图、说明文字、数据、组图、引语与下一间入口。
-->
<template>
  <div v-if="room" class="view rise">
    <RouterLink to="/" class="back-link">
      <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
      返回全部
    </RouterLink>

    <div class="room-layout">
      <PhotoFrame
        class="rise d1"
        :src="room.hero"
        :alt="room.heroAlt"
        loading="eager"
      />

      <div class="room-content rise d2">
        <p class="label">{{ room.code }}</p>
        <h1 class="t-hero room-title">{{ room.name }}</h1>
        <p class="t-lead room-lead">{{ room.lead }}</p>
        <p v-for="paragraph in room.paragraphs" :key="paragraph" class="t-body room-paragraph">
          {{ paragraph }}
        </p>

        <div class="room-spacer"></div>

        <div class="room-stats">
          <div v-for="stat in room.stats" :key="stat.label">
            <p class="stat-label">{{ stat.label }}</p>
            <p class="stat-value">{{ stat.value }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="room-gallery" :class="galleryClass">
      <PhotoFrame
        v-for="(image, index) in room.gallery"
        :key="image"
        :src="image"
        :alt="`${room.name} · 细节 ${index + 1}`"
      />
    </div>

    <QuoteBlock compact :quote="room.quote" :note="room.quoteNote" />

    <div class="tail-gap"></div>

    <PageFooter
      :text="room.next.label"
      :to="`/space/${room.next.roomId}`"
      link-text="翻下去"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useStore } from 'vuex'
import type { RootState } from '@/store'
import type { Room } from '@/types'
import PageFooter from '@/components/common/PageFooter.vue'
import PhotoFrame from '@/components/common/PhotoFrame.vue'
import QuoteBlock from '@/components/common/QuoteBlock.vue'

const store = useStore<RootState>()
const route = useRoute()
const router = useRouter()

const room = computed<Room | undefined>(
  () => store.getters['rooms/getRoomById'](String(route.params.id)) as Room | undefined
)

/** 无效房间 id 时回到空间首页 */
watchEffect(() => {
  if (!room.value) router.replace('/')
})

/** 根据组图数量切换列数，还原原型中 3 / 2 / 1 列的布局 */
const galleryClass = computed<string>(() => {
  const total = room.value?.gallery.length ?? 0
  if (total >= 3) return 'room-gallery--3'
  if (total === 2) return 'room-gallery--2'
  return 'room-gallery--1'
})
</script>
