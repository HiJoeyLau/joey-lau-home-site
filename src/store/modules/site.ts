/**
 * 模块 01 · 站点框架（Vuex 命名空间 site）
 * 模块职责：为左侧栏与联系页提供全站共享的品牌、导航和联系信息。
 * 状态字段：info（品牌信息）、nav（主导航）、contacts（社交链接）、details（联系页三列信息）
 * 数据来源：src/data/site.ts
 *
 * 文件名：site.ts
 * 文件作用：站点框架状态模块，只读数据存储。
 */
import { contactGroups, contactLinks, navItems, siteInfo } from '@/data/site'
import type { ContactDetail, ContactLink, NavItem, SiteInfo } from '@/types'

export interface SiteState {
  info: SiteInfo
  nav: NavItem[]
  contacts: ContactLink[]
  details: ContactDetail[][]
}

const state = (): SiteState => ({
  info: siteInfo,
  nav: navItems,
  contacts: contactLinks,
  details: contactGroups
})

export default {
  namespaced: true,
  state
}
