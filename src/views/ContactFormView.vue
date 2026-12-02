<!--
  模块 06 · 联系表单
  模块职责：展示联系信息，并实现姓名 → 邮箱 → 主题 → 留言的四步表单。
  入口路由：/contact
  状态来源：Vuex contact（step / form / errors / submitted / progress）
  数据来源：src/data/site.ts（联系信息、主题选项）
  组成文件：本视图、PageFooter

  文件名：ContactFormView.vue
  文件作用：联系页，负责联系信息、逐步校验、进度条、返回与完成态。
-->
<template>
  <div class="view rise">
    <div class="page-head">
      <div>
        <p class="label">Contact</p>
        <h1 class="t-hero contact-title">写信给我</h1>
      </div>
    </div>

    <p class="t-lead contact-lead">
      关于这个家、这些照片，或者只是想聊点什么，都可以写信。<br />
      通常两天内回。
    </p>

    <div class="contact-info">
      <div v-for="(group, groupIndex) in details" :key="groupIndex" class="contact-group">
        <div v-for="item in group" :key="item.label" class="contact-item">
          <p class="contact-label">{{ item.label }}</p>
          <a
            v-if="item.href"
            :href="item.href"
            class="contact-value"
            :target="item.href.startsWith('mailto') ? undefined : '_blank'"
            rel="noopener noreferrer"
          >
            {{ item.value }}
          </a>
          <p v-else class="contact-value">{{ item.value }}</p>
          <p v-if="item.note" class="contact-note">{{ item.note }}</p>
        </div>
      </div>
    </div>

    <form class="contact-form" novalidate @submit.prevent="handleNext">
      <div v-show="!submitted" class="form-progress">
        <div class="progress-top">
          <span class="mono step-now">{{ step }}</span>
          <span class="progress-divider">/</span>
          <span class="mono">4</span>
          <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </div>
        <div class="progress-track">
          <div class="progress-inner" :style="{ width: `${progress}%` }"></div>
        </div>
      </div>

      <section v-show="!submitted && step === 1" class="step-section">
        <h2 class="t-sub">怎么称呼你？</h2>
        <div class="step-field">
          <label class="field-label" for="fName">
            你的名字 <span class="required">*</span>
          </label>
          <input
            id="fName"
            class="field"
            type="text"
            placeholder="阿泽"
            autocomplete="name"
            maxlength="50"
            :value="form.name"
            @input="onInput('name', $event)"
          />
          <p v-show="errors.name" class="field-error">填个名字，方便我知道在跟谁聊。</p>
        </div>
      </section>

      <section v-show="!submitted && step === 2" class="step-section">
        <h2 class="t-sub">留个邮箱，好回你</h2>
        <div class="step-field">
          <label class="field-label" for="fMail">
            邮箱地址 <span class="required">*</span>
          </label>
          <input
            id="fMail"
            class="field"
            type="email"
            placeholder="you@email.com"
            autocomplete="email"
            maxlength="254"
            :value="form.email"
            @input="onInput('email', $event)"
          />
          <p v-show="errors.email" class="field-error">邮箱格式好像不太对。</p>
        </div>
      </section>

      <section v-show="!submitted && step === 3" class="step-section">
        <h2 class="t-sub">想聊点什么？</h2>
        <div class="topic-list">
          <button
            v-for="topic in topics"
            :key="topic.value"
            type="button"
            class="chip"
            :class="{ 'is-on': form.topic === topic.value }"
            @click="selectTopic(topic.value)"
          >
            {{ topic.label }}
          </button>
        </div>
        <p v-show="errors.topic" class="field-error">选一个，我好知道从哪说起。</p>
      </section>

      <section v-show="!submitted && step === 4" class="step-section">
        <h2 class="t-sub">具体说说</h2>
        <div class="step-field">
          <label class="field-label" for="fNote">
            想说的话 <span class="optional">（选填）</span>
          </label>
          <textarea
            id="fNote"
            class="field field-textarea"
            rows="3"
            maxlength="1000"
            placeholder="随便写，想到哪儿写到哪儿。"
            :value="form.note"
            @input="onInput('note', $event)"
          ></textarea>
        </div>
      </section>

      <section v-show="submitted" class="done-section">
        <div class="done-row">
          <span class="done-badge">
            <i class="fa-solid fa-check" aria-hidden="true"></i>
          </span>
          <div>
            <h2 class="t-sub">收到了</h2>
            <p class="t-body done-text">谢谢，我会在两天内回信。</p>
          </div>
        </div>
      </section>

      <p v-show="!submitted && submitError" class="field-error submit-error" role="alert">
        {{ submitError }}
      </p>

      <div v-show="!submitted" class="form-actions">
        <button
          type="button"
          class="back-btn"
          :style="{ opacity: step === 1 || submitting ? 0 : 1 }"
          :disabled="step === 1 || submitting"
          @click="handleBack"
        >
          <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
          返回上一步
        </button>
        <button type="submit" class="btn-ink" :disabled="submitting">
          <span>{{ submitLabel }}</span>
          <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </button>
      </div>
    </form>

    <div class="tail-gap"></div>

    <PageFooter
      text="表单只会送到我个人邮箱，不会用于任何推送。"
      to="/"
      link-text="回到空间"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useStore } from 'vuex'
import type { RootState } from '@/store'
import type { ContactDetail, ContactTopic } from '@/types'
import type { ContactForm } from '@/store/modules/contact'
import { contactTopics } from '@/data/site'
import { fetchContactTopics } from '@/services/contactApi'
import PageFooter from '@/components/common/PageFooter.vue'

type EditableField = 'name' | 'email' | 'note'

const store = useStore<RootState>()
const topics = ref<ContactTopic[]>([...contactTopics])

const step = computed<number>(() => store.state.contact.step)
const form = computed<ContactForm>(() => store.state.contact.form)
const errors = computed(() => store.state.contact.errors)
const submitted = computed<boolean>(() => store.state.contact.submitted)
const submitting = computed<boolean>(() => store.state.contact.submitting)
const submitError = computed<string>(() => store.state.contact.submitError)
const progress = computed<number>(() => store.getters['contact/progress'] as number)
const isLast = computed<boolean>(() => store.getters['contact/isLastStep'] as boolean)
const submitLabel = computed<string>(() =>
  submitting.value ? '提交中…' : isLast.value ? '提交' : '继续'
)
const details = computed<ContactDetail[][]>(() => store.state.site.details)

const onInput = (field: EditableField, event: Event): void => {
  const target = event.target as HTMLInputElement | HTMLTextAreaElement
  store.dispatch('contact/setField', { field, value: target.value })
}

const selectTopic = (topic: string): void => {
  store.dispatch('contact/setTopic', topic)
}

const handleNext = async (): Promise<void> => {
  await store.dispatch('contact/next')
}

const handleBack = (): void => {
  store.dispatch('contact/back')
}

/** 再次进入联系页时清空上次的完成态，方便重新写信；主题优先取接口下发 */
onMounted(async () => {
  if (store.state.contact.submitted) store.dispatch('contact/reset')
  try {
    const list = await fetchContactTopics()
    if (list.length > 0) topics.value = list
  } catch {
    // 接口不可用时沿用本地兜底主题
  }
})
</script>

<style scoped>
.contact-title {
  margin-top: 12px;
}

.contact-lead {
  margin-top: 16px;
}

.contact-info {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px 48px;
  margin-top: 32px;
}

.contact-group {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.contact-label {
  font-size: 10.5px;
  color: var(--faint);
}

.contact-value {
  display: block;
  margin-top: 6px;
  font-size: 12.5px;
  color: var(--ink);
  transition: color 0.3s;
}

a.contact-value:hover {
  color: var(--muted);
}

.contact-note {
  margin-top: 4px;
  font-size: 10.5px;
  color: var(--faint);
}

.contact-form {
  margin-top: 36px;
  padding-top: 32px;
  border-top: 1px solid var(--line);
}

.progress-top {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10.5px;
  color: var(--muted);
}

.progress-top i {
  margin-left: 4px;
  font-size: 8px;
}

.step-now {
  color: var(--ink);
}

.progress-divider {
  color: var(--line);
}

.progress-track {
  height: 2px;
  margin-top: 12px;
  background: #e9e4db;
}

.progress-inner {
  height: 100%;
  background: var(--ink);
  transition: width 0.5s;
}

.step-section {
  min-height: 132px;
  margin-top: 28px;
}

.step-field {
  margin-top: 24px;
}

.field-label {
  display: block;
  margin-bottom: 4px;
  font-size: 11.5px;
  color: var(--muted);
}

.required {
  color: var(--accent);
}

.optional {
  color: var(--muted);
}

.field {
  width: 100%;
  padding: 4px 0 12px;
  border: 0;
  border-bottom: 1px solid var(--line);
  border-radius: 0;
  background: transparent;
  color: var(--ink);
  font-family: inherit;
  font-size: 14px;
  outline: none;
  transition: border-color 0.3s;
}

.field::placeholder {
  color: var(--faint);
}

.field:focus {
  border-bottom-color: var(--ink);
  box-shadow: none;
}

.field-textarea {
  resize: none;
  line-height: 1.8;
}

.field-error {
  margin-top: 8px;
  font-size: 10.5px;
  color: var(--accent);
}

.submit-error {
  margin-top: 20px;
}

.btn-ink:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.topic-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 24px;
}

.topic-list + .field-error {
  margin-top: 12px;
}

.done-section {
  min-height: 132px;
  margin-top: 28px;
}

.done-row {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.done-badge {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  margin-top: 2px;
  border-radius: 50%;
  background: var(--ink);
  color: #fff;
  font-size: 11px;
}

.done-text {
  max-width: 420px;
  margin-top: 8px;
}

.form-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 32px;
}

.back-btn {
  padding: 0;
  border: 0;
  background: none;
  color: var(--muted);
  font-size: 11.5px;
  cursor: pointer;
  transition: color 0.3s, opacity 0.3s;
}

.back-btn:disabled {
  pointer-events: none;
}

.back-btn:hover {
  color: var(--ink);
}

.back-btn i {
  margin-right: 6px;
  font-size: 9px;
}

@media (max-width: 760px) {
  .contact-info {
    grid-template-columns: 1fr;
    gap: 20px;
    margin-top: 26px;
  }

  .contact-form {
    margin-top: 28px;
    padding-top: 26px;
  }
}
</style>
