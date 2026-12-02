/**
 * 模块 02 · 空间画廊（Vuex 命名空间 gallery）
 * 模块职责：维护照片数据与当前筛选条件，驱动首页照片网格和数量显示。
 * 状态字段：photos（全部照片）、activeFilter（all / living / dining / kitchen / study）
 * 读取接口：filteredPhotos、photoCount
 * 写入接口：setFilter
 * 数据来源：src/data/gallery.ts
 *
 * 文件名：gallery.ts
 * 文件作用：空间画廊状态模块。
 */
import type { Commit } from 'vuex'
import { galleryPhotos } from '@/data/gallery'
import type { FilterKey, Photo } from '@/types'

export interface GalleryState {
  photos: Photo[]
  activeFilter: FilterKey
}

export default {
  namespaced: true,
  state: (): GalleryState => ({
    photos: galleryPhotos,
    activeFilter: 'all'
  }),
  getters: {
    /** 按当前分类过滤后的照片 */
    filteredPhotos(state: GalleryState): Photo[] {
      if (state.activeFilter === 'all') return state.photos
      return state.photos.filter((photo) => photo.category === state.activeFilter)
    },
    /** 当前可见照片数量，对应页面右上角计数 */
    photoCount(_state: GalleryState, getters: { filteredPhotos: Photo[] }): number {
      return getters.filteredPhotos.length
    }
  },
  mutations: {
    SET_FILTER(state: GalleryState, filter: FilterKey) {
      state.activeFilter = filter
    }
  },
  actions: {
    setFilter({ commit }: { commit: Commit }, filter: FilterKey) {
      commit('SET_FILTER', filter)
    }
  }
}
