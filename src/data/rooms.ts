/**
 * 文件名：rooms.ts
 * 所属模块：房间详情
 * 作用：维护客厅、餐厅、厨房、书房四个空间的文案、图片、数据与下一页关系。
 */
import type { Room } from '@/types'
import { imageUrl } from '@/utils/assets'

export const rooms: Room[] = [
  {
    id: 'living',
    code: 'Space / 01',
    name: '客厅',
    hero: imageUrl('04-living-tv.jpg'),
    heroAlt: '客厅 · 电视墙与音箱',
    lead:
      '家里待得最久的一间，也是最后才定下来的一间。电视墙、音箱和一条矮柜定下之后，其它东西才慢慢跟上。',
    paragraphs: [
      '墙是暖白的，深色都留在电视柜和那对音箱上。它们撑住了整个房间的重量，其它东西都可以轻一点。',
      '白天基本不开灯。光从哪儿来，比用什么灯更要紧；晚上开的每一盏，都只照着需要被看见的东西。'
    ],
    gallery: [
      imageUrl('03-living-wide.jpg'),
      imageUrl('09-living-stair.jpg'),
      imageUrl('10-living-console.jpg')
    ],
    galleryAlt: '客厅 · 细节',
    quote: '先想清楚你要在这个房间里做什么，再决定它长什么样。',
    stats: [
      { label: '区域', value: '客厅' },
      { label: '照片', value: '4 张' },
      { label: '拍摄', value: '自家实拍' }
    ],
    next: { roomId: 'dining', label: '下一间：餐厅 · 手工砖与卡座' }
  },
  {
    id: 'dining',
    code: 'Space / 02',
    name: '餐厅',
    hero: imageUrl('07-dining-sideboard.jpg'),
    heroAlt: '餐厅 · 餐边柜与手工砖',
    lead:
      '这一面墙是手工砖。砖不是正方的，边也不齐，缝留得宽一点反而好看——机器压的砖太齐整，贴满一面会像瓷砖店。',
    paragraphs: [
      '餐边柜是悬空挂上去的，柜底留一道缝藏灯带。台面上只放常用的几样：微波炉、咖啡机、水瓶和杯子，伸手就够得着。上面一层木搁板，摆着天天用的玻璃杯。',
      '靠墙那排是卡座。坐着比椅子舒服，因为背后有东西靠着；掀开坐垫全是收纳，米面油、备用餐具、一年用两次的锅，都塞在下面。',
      '餐桌是木的，坐得下四个人。平时一个人吃饭，就坐靠窗那一侧。'
    ],
    gallery: [imageUrl('05-dining-counter.jpg'), imageUrl('08-dining-table.jpg')],
    galleryAlt: '餐厅 · 细节',
    quote: '砖缝不齐，反而比整齐的更耐看',
    quoteNote: '—— 手工砖，也是这间屋里最常被问到的材料',
    stats: [
      { label: '区域', value: '餐厅' },
      { label: '照片', value: '3 张' },
      { label: '拍摄', value: '自家实拍' }
    ],
    next: { roomId: 'kitchen', label: '下一间：厨房 · 开放式与一道玻璃' }
  },
  {
    id: 'kitchen',
    code: 'Space / 03',
    name: '厨房',
    hero: imageUrl('12-kitchen-cabinet.jpg'),
    heroAlt: '厨房 · 橱柜',
    lead:
      '做成了开放式，但没敢完全敞开——灶台和餐厅之间加了一道玻璃移门。炒菜时拉上，平时推开，视线和声音都还是连着的。',
    paragraphs: [
      '吊柜做到顶，够不着的那一层放一年开两次的东西。柜底一条灯带，切菜时手不会挡光。地柜用木色，白门板在下面太容易脏。',
      '台面尽量空着。刀、砧板、调料各有固定位置，用完就归位——台面一乱，开放式厨房的缺点会一次性全暴露。',
      '靠门口那段台面故意做长了一节，当备餐台用；一个人吃饭，直接站在这儿吃也行。'
    ],
    gallery: [imageUrl('11-kitchen.jpg')],
    galleryAlt: '厨房 · 细节',
    quote: '开放不等于敞开，中间那扇玻璃就是分寸',
    quoteNote: '—— 一道移门，解决了开放式厨房最大的顾虑',
    stats: [
      { label: '区域', value: '厨房' },
      { label: '照片', value: '2 张' },
      { label: '拍摄', value: '自家实拍' }
    ],
    next: { roomId: 'study', label: '下一间：书房 · 只为自己用的房间' }
  },
  {
    id: 'study',
    code: 'Space / 04',
    name: '书房',
    hero: imageUrl('13-study-computer.jpg'),
    heroAlt: '书房 · 两台显示器',
    lead: '家里唯一一个只给自己用的房间。桌子够长，两台显示器并排，一把坐久了不难受的椅子。',
    paragraphs: [
      '桌面是木色，吊柜同样做到顶，柜底留灯带。显示器架高了一点，键盘能推进去，台面就空出来了。',
      '桌上只留正在做的事。手柄、耳机、水杯各有位置，线全部收在桌下的线槽里。',
      '椅子是这间屋里唯一舍得花钱的家具。坐八小时和坐两小时，本来就是两种椅子。'
    ],
    gallery: [imageUrl('06-study-desk.jpg')],
    galleryAlt: '书房 · 细节',
    quote: '桌面干净，脑子才不吵',
    quoteNote: '—— 也是这个家所有桌面共用的规矩',
    stats: [
      { label: '区域', value: '书房' },
      { label: '照片', value: '2 张' },
      { label: '拍摄', value: '自家实拍' }
    ],
    next: { roomId: 'living', label: '回到第一间：客厅 · 5.1 家庭影院' }
  }
]
