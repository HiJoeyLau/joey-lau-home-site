<!--
  文件名：GalleryFilterChips.vue
  所属模块：空间画廊（模块 02）
  作用：渲染“全部 / 客厅 / 餐厅 / 厨房 / 书房”筛选项，并把选择结果抛给父组件。
-->
<template>
  <div class="filter-bar" role="group" aria-label="按区域筛选照片">
    <button
      v-for="option in options"
      :key="option.key"
      type="button"
      class="chip"
      :class="{ 'is-on': option.key === active }"
      @click="emit('select', option.key)"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
import type { FilterKey, FilterOption } from '@/types'

defineProps<{
  options: FilterOption[]
  active: FilterKey
}>()

const emit = defineEmits<{
  select: [key: FilterKey]
}>()
</script>
