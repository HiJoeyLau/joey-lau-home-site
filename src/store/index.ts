/**
 * 文件名：index.ts
 * 所属模块：全局状态（Vuex Store）
 * 作用：注册 site、gallery、rooms、journey、contact 五个命名空间模块，并导出 RootState 类型。
 */
import { createStore } from 'vuex'
import site, { type SiteState } from './modules/site'
import gallery, { type GalleryState } from './modules/gallery'
import rooms, { type RoomsState } from './modules/rooms'
import journey, { type JourneyState } from './modules/journey'
import contact, { type ContactState } from './modules/contact'

export interface RootState {
  site: SiteState
  gallery: GalleryState
  rooms: RoomsState
  journey: JourneyState
  contact: ContactState
}

const store = createStore<RootState>({
  modules: {
    site,
    gallery,
    rooms,
    journey,
    contact
  }
})

export default store
