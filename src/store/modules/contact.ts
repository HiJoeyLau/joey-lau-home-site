/**
 * 模块 06 · 联系表单（Vuex 命名空间 contact）
 * 模块职责：管理四步表单的步骤、内容、校验、进度、提交状态与完成态。
 * 状态字段：step、totalSteps、form、errors、submitted、submitting、submitError
 * 读取接口：progress、isFirstStep、isLastStep
 * 写入接口：setField、setTopic、validate、next、back、reset
 * 主题数据：src/data/site.ts（兜底）+ GET /api/v1/contact-topics（接口下发）
 *
 * 文件名：contact.ts
 * 文件作用：联系表单状态模块，最后一步异步调用提交接口。
 */
import type { Commit, Dispatch } from 'vuex'
import {
  ContactApiError,
  submitContactMessage,
  type ContactMessagePayload
} from '@/services/contactApi'

export interface ContactForm {
  name: string
  email: string
  topic: string
  note: string
}

export interface ContactErrors {
  name: boolean
  email: boolean
  topic: boolean
}

export interface ContactState {
  step: number
  totalSteps: number
  form: ContactForm
  errors: ContactErrors
  submitted: boolean
  submitting: boolean
  submitError: string
  /** 幂等键：首次提交时生成，重试复用，防止重复发信 */
  idempotencyKey: string
}

type ErrorField = keyof ContactErrors
type FormField = keyof ContactForm

const createInitialState = (): ContactState => ({
  step: 1,
  totalSteps: 4,
  form: {
    name: '',
    email: '',
    topic: '',
    note: ''
  },
  errors: {
    name: false,
    email: false,
    topic: false
  },
  submitted: false,
  submitting: false,
  submitError: '',
  idempotencyKey: ''
})

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const NAME_MAX = 50
const EMAIL_MAX = 254
const NOTE_MAX = 1000

const createIdempotencyKey = (): string =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `cm-${Date.now()}-${Math.random().toString(16).slice(2)}`

/** 把接口错误转换成面向用户的提示 */
const toFriendlyMessage = (error: unknown): string => {
  if (error instanceof ContactApiError) {
    if (error.status === 0) return '网络异常，请检查网络后重试。'
    if (error.status === 400) return '信息校验没通过，请检查后再试。'
    if (error.status === 429) return '提交太频繁了，请稍后再试。'
    if (error.status >= 500) return '服务暂时不可用，请稍后重试。'
    return error.message
  }
  return '提交失败，请稍后重试。'
}

export default {
  namespaced: true,
  state: createInitialState,
  getters: {
    /** 进度条百分比 */
    progress(state: ContactState): number {
      return state.submitted ? 100 : (state.step / state.totalSteps) * 100
    },
    isFirstStep(state: ContactState): boolean {
      return state.step === 1
    },
    isLastStep(state: ContactState): boolean {
      return state.step === state.totalSteps
    }
  },
  mutations: {
    SET_FIELD(state: ContactState, payload: { field: FormField; value: string }) {
      state.form[payload.field] = payload.value
      if (payload.field === 'name') state.errors.name = false
      if (payload.field === 'email') state.errors.email = false
    },
    SET_TOPIC(state: ContactState, topic: string) {
      state.form.topic = topic
      state.errors.topic = false
    },
    SET_ERROR(state: ContactState, payload: { field: ErrorField; value: boolean }) {
      state.errors[payload.field] = payload.value
    },
    GO_NEXT(state: ContactState) {
      if (state.step < state.totalSteps) state.step += 1
    },
    GO_BACK(state: ContactState) {
      if (state.step > 1) state.step -= 1
    },
    SET_SUBMITTING(state: ContactState, value: boolean) {
      state.submitting = value
    },
    SET_SUBMIT_ERROR(state: ContactState, message: string) {
      state.submitError = message
    },
    SET_IDEMPOTENCY_KEY(state: ContactState, key: string) {
      state.idempotencyKey = key
    },
    SUBMIT(state: ContactState) {
      state.submitted = true
      state.submitError = ''
    },
    RESET(state: ContactState) {
      Object.assign(state, createInitialState())
    }
  },
  actions: {
    setField(
      { commit }: { commit: Commit },
      payload: { field: FormField; value: string }
    ) {
      commit('SET_FIELD', payload)
    },
    setTopic({ commit }: { commit: Commit }, topic: string) {
      commit('SET_TOPIC', topic)
    },
    /** 校验当前步骤，返回是否通过 */
    validate({ state, commit }: { state: ContactState; commit: Commit }): boolean {
      if (state.step === 1) {
        const name = state.form.name.trim()
        const ok = name.length > 0 && name.length <= NAME_MAX
        commit('SET_ERROR', { field: 'name', value: !ok })
        return ok
      }
      if (state.step === 2) {
        const email = state.form.email.trim()
        const ok = EMAIL_PATTERN.test(email) && email.length <= EMAIL_MAX
        commit('SET_ERROR', { field: 'email', value: !ok })
        return ok
      }
      if (state.step === 3) {
        const ok = state.form.topic.length > 0
        commit('SET_ERROR', { field: 'topic', value: !ok })
        return ok
      }
      return state.form.note.trim().length <= NOTE_MAX
    },
    /** 继续下一步；最后一步校验通过后调用接口提交 */
    async next({ state, dispatch, commit }: {
      state: ContactState
      dispatch: Dispatch
      commit: Commit
    }) {
      if (state.submitted || state.submitting) return
      const valid = await dispatch('validate')
      if (!valid) return
      if (state.step < state.totalSteps) {
        commit('GO_NEXT')
        return
      }

      if (!state.idempotencyKey) {
        commit('SET_IDEMPOTENCY_KEY', createIdempotencyKey())
      }
      commit('SET_SUBMIT_ERROR', '')
      commit('SET_SUBMITTING', true)
      try {
        const payload: ContactMessagePayload = {
          name: state.form.name.trim(),
          email: state.form.email.trim(),
          topic: state.form.topic,
          note: state.form.note.trim(),
          source: 'website-contact-form'
        }
        await submitContactMessage(payload, state.idempotencyKey)
        commit('SUBMIT')
      } catch (error) {
        commit('SET_SUBMIT_ERROR', toFriendlyMessage(error))
      } finally {
        commit('SET_SUBMITTING', false)
      }
    },
    back({ state, commit }: { state: ContactState; commit: Commit }) {
      if (state.step > 1) commit('GO_BACK')
    },
    reset({ commit }: { commit: Commit }) {
      commit('RESET')
    }
  }
}
