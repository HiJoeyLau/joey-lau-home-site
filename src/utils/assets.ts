/**
 * 文件名：assets.ts
 * 所属模块：公共工具
 * 作用：统一生成 public 目录下图片的访问地址，兼容 Vite 的 BASE_URL 配置。
 */
export const imageUrl = (fileName: string): string =>
  `${import.meta.env.BASE_URL}images/${fileName}`
