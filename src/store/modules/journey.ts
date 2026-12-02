/**
 * 模块 05 · 经历时间线（Vuex 命名空间 journey）
 * 模块职责：保存家的关键时间节点，供经历页按时间倒序展示。
 * 状态字段：entries（节点 id、标题、日期）
 * 读取接口：sortedEntries
 * 数据来源：src/data/journey.ts
 *
 * 文件名：journey.ts
 * 文件作用：经历时间线状态模块。
 */
import { journeyEntries } from '@/data/journey'
import type { JourneyEntry } from '@/types'

export interface JourneyState {
  entries: JourneyEntry[]
}

export default {
  namespaced: true,
  state: (): JourneyState => ({
    entries: journeyEntries
  }),
  getters: {
    sortedEntries(state: JourneyState): JourneyEntry[] {
      return [...state.entries].sort((a, b) => b.date.localeCompare(a.date))
    }
  }
}
