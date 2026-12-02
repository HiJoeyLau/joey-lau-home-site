/**
 * 模块 03 · 房间详情（Vuex 命名空间 rooms）
 * 模块职责：保存四个房间的完整详情，供房间详情页按路由 id 读取。
 * 状态字段：rooms（客厅 / 餐厅 / 厨房 / 书房）
 * 读取接口：getRoomById(id)、roomList
 * 数据来源：src/data/rooms.ts
 *
 * 文件名：rooms.ts
 * 文件作用：房间详情状态模块。
 */
import { rooms } from '@/data/rooms'
import type { Room } from '@/types'

export interface RoomsState {
  rooms: Room[]
}

export default {
  namespaced: true,
  state: (): RoomsState => ({
    rooms
  }),
  getters: {
    /** 根据路由参数获取房间，找不到时返回 undefined */
    getRoomById(state: RoomsState) {
      return (id: string): Room | undefined => state.rooms.find((room) => room.id === id)
    },
    roomList(state: RoomsState): Room[] {
      return state.rooms
    }
  }
}
