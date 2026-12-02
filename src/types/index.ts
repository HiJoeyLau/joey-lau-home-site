/**
 * 文件名：index.ts
 * 所属模块：类型定义
 * 作用：集中声明站点信息、空间照片、房间详情、经历时间线等业务类型。
 */
export type RoomId = 'living' | 'dining' | 'kitchen' | 'study'

/** 照片筛选键：all 表示全部，其余对应房间 */
export type FilterKey = 'all' | RoomId

export interface Photo {
  id: number
  /** 图片完整地址 */
  src: string
  alt: string
  /** 所属房间分类 */
  category: RoomId
  /** 点击后跳转的房间 */
  roomId: RoomId
  roomName: string
  /** 图片悬浮时展示的说明 */
  caption: string
}

export interface FilterOption {
  key: FilterKey
  label: string
}

export interface RoomStat {
  label: string
  value: string
}

export interface Room {
  id: RoomId
  /** 例如 Space / 01 */
  code: string
  name: string
  hero: string
  heroAlt: string
  lead: string
  paragraphs: string[]
  gallery: string[]
  galleryAlt: string
  quote: string
  quoteNote?: string
  stats: RoomStat[]
  next: {
    roomId: RoomId
    label: string
  }
}

export interface JourneyEntry {
  id: number
  title: string
  date: string
}

export interface NavItem {
  key: string
  label: string
  to: string
}

export interface ContactLink {
  label: string
  href: string
}

export interface SiteInfo {
  name: string
  tagline: string
  intro: string[]
  email: string
  copyright: string
}

export interface ContactDetail {
  label: string
  value: string
  href?: string
  note?: string
}

/** 联系表单主题选项：value 用于提交，label 用于展示 */
export interface ContactTopic {
  value: string
  label: string
}
