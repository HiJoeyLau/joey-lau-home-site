<!--
  模块 02 · 空间画廊
  模块职责：展示全部空间照片，按区域筛选，并跳转到对应房间详情。
  入口路由：/
  状态来源：Vuex gallery（activeFilter / filteredPhotos / photoCount）
  数据来源：src/data/gallery.ts
  组成文件：本视图、GalleryFilterChips、GalleryPhotoCard

  文件名：SpaceGalleryView.vue
  文件作用：首页画廊页，负责页头计数、筛选条、照片网格与页尾。
-->
<template>
  <div class="view rise">
    <div class="page-head">
      <div>
        <p class="label">The house</p>
        <p class="page-head__sub">按区域看这个家</p>
      </div>
      <div class="page-head__meta">
        <p class="photo-count mono"><span>{{ count }}</span> 张照片</p>
      </div>
    </div>

    <GalleryFilterChips :options="filters" :active="activeFilter" @select="selectFilter" />

    <div class="grid-3 photo-grid">
      <GalleryPhotoCard v-for="photo in photos" :key="photo.id" :photo="photo" />
    </div>

    <div class="tail-gap"></div>

    <PageFooter
      text="照片都是自己拍的，没有摆拍，也没有滤镜堆叠。"
      to="/about"
      link-text="这个家是怎么来的"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import type { RootState } from '@/store'
import type { FilterKey, Photo } from '@/types'
import { galleryFilters } from '@/data/gallery'
import PageFooter from '@/components/common/PageFooter.vue'
import GalleryFilterChips from '@/components/gallery/GalleryFilterChips.vue'
import GalleryPhotoCard from '@/components/gallery/GalleryPhotoCard.vue'

const store = useStore<RootState>()
const filters = galleryFilters

const photos = computed<Photo[]>(() => store.getters['gallery/filteredPhotos'] as Photo[])
const count = computed<number>(() => store.getters['gallery/photoCount'] as number)
const activeFilter = computed<FilterKey>(() => store.state.gallery.activeFilter)

const selectFilter = (key: FilterKey): void => {
  store.dispatch('gallery/setFilter', key)
}
</script>
