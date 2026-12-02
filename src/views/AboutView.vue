<!--
  模块 04 · 关于这个家
  模块职责：介绍房子的基本情况、改造思路与三张配图。
  入口路由：/about
  数据来源：src/data/about.ts
  组成文件：本视图、PhotoFrame、QuoteBlock、PageFooter

  文件名：AboutView.vue
  文件作用：关于页，负责正文、主图、引语、三图与页尾跳转。
-->
<template>
  <div class="view rise">
    <div class="about-layout">
      <div class="about-copy rise">
        <p class="label">About</p>
        <h1 class="t-hero about-title">关于<br />这个家</h1>

        <p class="t-lead about-lead">{{ content.lead }}</p>
        <p v-for="paragraph in content.paragraphs" :key="paragraph" class="t-body about-paragraph">
          {{ paragraph }}
        </p>
      </div>

      <PhotoFrame
        class="about-photo rise d2"
        :src="content.hero.src"
        :alt="content.hero.alt"
        loading="eager"
      />
    </div>

    <QuoteBlock class="about-quote" :quote="content.quote" :note="content.quoteNote" />

    <div class="grid-3 about-photos">
      <PhotoFrame
        v-for="image in content.images"
        :key="image.src"
        :src="image.src"
        :alt="image.alt"
      />
    </div>

    <div class="tail-gap"></div>

    <PageFooter
      text="从拿到钥匙到现在，发生了这些事。"
      to="/journey"
      link-text="翻一翻经历"
    />
  </div>
</template>

<script setup lang="ts">
import { aboutContent } from '@/data/about'
import PageFooter from '@/components/common/PageFooter.vue'
import PhotoFrame from '@/components/common/PhotoFrame.vue'
import QuoteBlock from '@/components/common/QuoteBlock.vue'

const content = aboutContent
</script>

<style scoped>
.about-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  align-items: start;
  gap: 48px;
}

.about-title {
  margin-top: 20px;
}

.about-lead {
  margin-top: 28px;
}

.about-paragraph {
  margin-top: 20px;
}

.about-photo {
  width: 100%;
}

.about-quote {
  margin-top: 64px;
}

.about-photos {
  margin-top: 56px;
}

@media (max-width: 992px) {
  .about-layout {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .about-photo {
    max-width: 340px;
  }
}

@media (max-width: 760px) {
  .about-quote,
  .about-photos {
    margin-top: 40px;
  }
}
</style>
