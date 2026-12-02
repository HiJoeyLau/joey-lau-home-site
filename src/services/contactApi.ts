/**
 * 文件名：contactApi.ts
 * 所属模块：接口请求
 * 作用：封装联系表单 REST 接口（主题列表、提交留言），统一处理响应与错误。
 * 接口文档：docs/contact-form-api.md
 */

import type { ContactTopic } from '@/types'

export interface ContactMessagePayload {
  name: string
  email: string
  topic: string
  note?: string
  source?: string
}

export type EmailStatus = 'queued' | 'sent' | 'failed'

export interface ContactMessageResponse {
  id: string
  topic: string
  emailStatus: EmailStatus
  submittedAt: string
  emailSentAt: string | null
}

interface ApiErrorBody {
  code?: string
  message?: string
  details?: Array<{ field?: string; reason?: string }>
  requestId?: string
  /** FastAPI 默认校验错误结构 */
  detail?: Array<{ loc?: Array<string | number>; msg?: string }>
}

export class ContactApiError extends Error {
  readonly status: number
  readonly code: string
  readonly requestId?: string

  constructor(status: number, code: string, message: string, requestId?: string) {
    super(message)
    this.name = 'ContactApiError'
    this.status = status
    this.code = code
    this.requestId = requestId
  }
}

const BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '/api/v1').replace(/\/+$/, '')

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      ...init,
      headers: {
        Accept: 'application/json',
        ...init?.headers
      }
    })
  } catch {
    throw new ContactApiError(0, 'NETWORK_ERROR', '网络异常，请检查网络后重试')
  }

  const contentType = response.headers.get('content-type') ?? ''
  const body: unknown = contentType.includes('application/json')
    ? await response.json().catch(() => null)
    : null

  if (!response.ok) {
    const error = (body ?? {}) as ApiErrorBody
    const message =
      error.message ??
      error.detail?.map((item) => item.msg).filter(Boolean).join('；') ??
      `请求失败（${response.status}）`
    throw new ContactApiError(
      response.status,
      error.code ?? 'HTTP_ERROR',
      message,
      error.requestId
    )
  }

  return body as T
}

/** 获取联系表单第三步的可选主题 */
export async function fetchContactTopics(): Promise<ContactTopic[]> {
  const result = await request<{ data: ContactTopic[] }>('/contact-topics')
  return result.data
}

/** 提交联系表单，服务端创建留言并触发通知邮件 */
export function submitContactMessage(
  payload: ContactMessagePayload,
  idempotencyKey?: string
): Promise<ContactMessageResponse> {
  return request<ContactMessageResponse>('/contact-messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {})
    },
    body: JSON.stringify(payload)
  })
}
