<!--
  文件名：QuoteBlock.vue
  所属模块：公共组件
  作用：展示左侧暖橙竖线引语，可附加来源说明，并支持详情页紧凑字号。
-->
<template>
  <blockquote class="quote-block" :class="{ 'quote-block--compact': compact }">
    <p class="quote-text">“{{ quote }}”</p>
    <p v-if="note" class="quote-note">{{ note }}</p>
  </blockquote>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    quote: string
    note?: string
    compact?: boolean
  }>(),
  {
    note: '',
    compact: false
  }
)
</script>
