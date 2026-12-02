/**
 * 文件名：env.d.ts
 * 所属模块：工程配置
 * 作用：为 TypeScript 声明 .vue 单文件组件与 Vite 环境变量类型。
 */
/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>
  export default component
}
