/**
 * 文件名：about.ts
 * 所属模块：关于这个家（模块 04）
 * 作用：维护关于页的正文、引语与三张配图数据。
 */
import { imageUrl } from '@/utils/assets'

export const aboutContent = {
  lead:
    '这不是装修攻略，也不是改造教程。它只是一个家在使用过程中的样子：光什么时候进来，东西放在哪里，人待在哪。',
  paragraphs: [
    '房子是精装的，交到手上时墙和地都已经做好了。我没有砸墙，也没有动结构——能做的只有软装、灯光和收纳。于是这件事变得很慢：先确定一盏灯的位置，再看沙发放不放得下，最后才是画和植物。',
    '改到现在，家里还是每周都在动。挪一把椅子、换一条毯子、把唱片重新排一遍，都算改动。照片也都因此一直在重拍。'
  ],
  quote: '家不是一次装完的，是住出来的。',
  quoteNote: '—— 也是这个网站存在的理由',
  images: [
    { src: imageUrl('06-study-desk.jpg'), alt: '书房 · 书桌' },
    { src: imageUrl('07-dining-sideboard.jpg'), alt: '餐厅 · 餐边柜' },
    { src: imageUrl('11-kitchen.jpg'), alt: '厨房 · 吊柜' }
  ],
  hero: {
    src: imageUrl('04-living-tv.jpg'),
    alt: '客厅 · 电视墙与音箱'
  }
}
