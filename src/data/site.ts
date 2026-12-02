/**
 * 文件名：site.ts
 * 所属模块：站点信息
 * 作用：维护 Joey Lau 的品牌信息、导航菜单、社交链接与联系页展示数据。
 */
import type { ContactDetail, ContactLink, ContactTopic, NavItem, SiteInfo } from '@/types'

export const siteInfo: SiteInfo = {
  name: 'Joey Lau',
  tagline: '空间 · 摄影 · 日子',
  intro: ['一套精装房，不砸墙。', '靠软装和光，', '慢慢住成自己的样子。'],
  email: 'hi_joeylau@163.com',
  copyright: '© 2026 Joey Lau'
}

export const navItems: NavItem[] = [
  { key: 'space', label: '空间', to: '/' },
  { key: 'about', label: '关于', to: '/about' },
  { key: 'journey', label: '经历', to: '/journey' },
  { key: 'contact', label: '联系', to: '/contact' }
]

export const contactLinks: ContactLink[] = [
  { label: 'hi_joeylau@163.com', href: 'mailto:hi_joeylau@163.com' },
  { label: '抖音 · Joey同学', href: 'https://v.douyin.com/v4Z-Gqxckg8/' },
  { label: '小红书 · Joey同学', href: 'https://xhslink.cn/o/867o96c6TtW' }
]

/** 联系页信息区：按原型分为三列 */
export const contactGroups: ContactDetail[][] = [
  [
    { label: '城市', value: '福建 · 福州' },
    { label: '邮箱', value: 'hi_joeylau@163.com', href: 'mailto:hi_joeylau@163.com' }
  ],
  [
    { label: '抖音', value: 'Joey 同学', href: 'https://v.douyin.com/v4Z-Gqxckg8/' },
    { label: '小红书', value: 'Joey 同学', href: 'https://xhslink.cn/o/867o96c6TtW' }
  ],
  [{ label: '相关链接', value: '个人主页', note: '开发中，敬请期待' }]
]

/** 联系表单第三步的可选主题（接口不可用时的本地兜底） */
export const contactTopics: ContactTopic[] = [
  { value: 'home', label: '关于这个家' },
  { value: 'photo', label: '关于照片' },
  { value: 'business', label: '商务合作' },
  { value: 'greeting', label: '只是打个招呼' },
  { value: 'other', label: '其他' }
]
