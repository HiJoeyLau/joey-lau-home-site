/**
 * 文件名：journey.ts
 * 所属模块：经历时间线
 * 作用：维护从拿到钥匙到现在的关键时间节点数据。
 */
import type { JourneyEntry } from '@/types'

export const journeyEntries: JourneyEntry[] = [
  { id: 1, title: '开始按房间整理照片，做了这个网站', date: '2026.09' },
  { id: 2, title: '阳台封窗，客厅终于连成了一片', date: '2026.03' },
  { id: 3, title: '入住，第一晚只开了一盏灯', date: '2025.12' },
  { id: 4, title: '硬装收尾，开始一件件往家里搬东西', date: '2025.10' },
  { id: 5, title: '开始装修：不砸墙，先把灯定下来', date: '2025.07' },
  { id: 6, title: '拿到第一套房子的钥匙', date: '2024.11' }
]
