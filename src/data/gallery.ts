/**
 * 文件名：gallery.ts
 * 所属模块：空间画廊
 * 作用：维护首页照片列表与筛选条件，照片顺序与高保真原型保持一致。
 */
import type { FilterOption, Photo } from '@/types'
import { imageUrl } from '@/utils/assets'

export const galleryFilters: FilterOption[] = [
  { key: 'all', label: '全部' },
  { key: 'living', label: '客厅' },
  { key: 'dining', label: '餐厅' },
  { key: 'kitchen', label: '厨房' },
  { key: 'study', label: '书房' }
]

export const galleryPhotos: Photo[] = [
  {
    id: 1,
    src: imageUrl('02-living-dining.jpg'),
    alt: '客厅 · 从餐桌看过去，客厅是连着的',
    category: 'living',
    roomId: 'living',
    roomName: '客厅',
    caption: '从餐桌看过去，客厅是连着的'
  },
  {
    id: 2,
    src: imageUrl('03-living-wide.jpg'),
    alt: '客厅 · 白天靠窗，晚上才开灯',
    category: 'living',
    roomId: 'living',
    roomName: '客厅',
    caption: '白天靠窗，晚上才开灯'
  },
  {
    id: 3,
    src: imageUrl('04-living-tv.jpg'),
    alt: '客厅 · 5.1 影院：两只落地箱、一只中置',
    category: 'living',
    roomId: 'living',
    roomName: '客厅',
    caption: '电视墙、两只音箱和一条矮柜'
  },
  {
    id: 4,
    src: imageUrl('05-dining-counter.jpg'),
    alt: '餐厅 · 水壶和微波炉固定在同一个角落',
    category: 'dining',
    roomId: 'dining',
    roomName: '餐厅',
    caption: '水壶和微波炉固定在同一个角落'
  },
  {
    id: 5,
    src: imageUrl('06-study-desk.jpg'),
    alt: '书房 · 桌面只留正在做的事',
    category: 'study',
    roomId: 'study',
    roomName: '书房',
    caption: '桌面只留正在做的事'
  },
  {
    id: 6,
    src: imageUrl('07-dining-sideboard.jpg'),
    alt: '餐厅 · 餐边柜后面那面手工砖',
    category: 'dining',
    roomId: 'dining',
    roomName: '餐厅',
    caption: '餐边柜后面那面手工砖'
  },
  {
    id: 7,
    src: imageUrl('08-dining-table.jpg'),
    alt: '餐厅 · 一把椅子，一排能收纳的卡座',
    category: 'dining',
    roomId: 'dining',
    roomName: '餐厅',
    caption: '一把椅子，一排能收纳的卡座'
  },
  {
    id: 8,
    src: imageUrl('09-living-stair.jpg'),
    alt: '客厅 · 换一个高度看同一面墙',
    category: 'living',
    roomId: 'living',
    roomName: '客厅',
    caption: '换一个高度看同一面墙'
  },
  {
    id: 9,
    src: imageUrl('10-living-console.jpg'),
    alt: '客厅 · 功放和播放器都藏在柜子里',
    category: 'living',
    roomId: 'living',
    roomName: '客厅',
    caption: '黑胶唱机放在电视柜上'
  },
  {
    id: 10,
    src: imageUrl('11-kitchen.jpg'),
    alt: '厨房 · 玻璃移门隔开灶台和餐桌',
    category: 'kitchen',
    roomId: 'kitchen',
    roomName: '厨房',
    caption: '玻璃移门隔开灶台和餐桌'
  },
  {
    id: 11,
    src: imageUrl('12-kitchen-cabinet.jpg'),
    alt: '厨房 · 白柜门在上，木柜门在下',
    category: 'kitchen',
    roomId: 'kitchen',
    roomName: '厨房',
    caption: '白柜门在上，木柜门在下'
  },
  {
    id: 12,
    src: imageUrl('13-study-computer.jpg'),
    alt: '书房 · 两台显示器，一把好椅子',
    category: 'study',
    roomId: 'study',
    roomName: '书房',
    caption: '两台显示器，一把好椅子'
  }
]
