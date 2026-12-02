# Joey Lau · 家居主页前端工程

基于 `02_高保真原型` 还原的个人家居网站，使用 **Vue 3 + TypeScript + Bootstrap 5 + Vuex 4 + Vite** 构建。

- 页面结构：左侧固定信息栏 + 右侧内容区，与原型保持一致。
- 设计系统：白纸、暖墨与一根发丝线；色彩、字号、间距、动效均按原型还原。
- 全局状态：品牌信息、照片、房间、经历、联系表单统一存放在 Vuex。
- 模块命名：全局模块划分只体现在目录与文件命名中，页面内不展示模块标签。
- 模块注释：每个代码文件头部都标注文件名、所属模块与作用；模块入口文件额外说明入口路由、状态来源、数据来源与组成文件。

---

## 一、快速开始

```bash
cd 03_前端工程
npm install
npm run dev      # 本地开发，默认 http://localhost:5173
npm run build    # 类型检查 + 生产构建
npm run preview  # 预览构建产物
```

技术依赖：`vue`、`vue-router`、`vuex`、`bootstrap`、`@fortawesome/fontawesome-free`、`vite`、`typescript`、`sass`。

---

## 二、全局模块划分

| 模块 | 名称 | 对应文件 / 目录 | 职责 |
| --- | --- | --- | --- |
| 模块 01 | 站点框架 | `layout/`、`styles/main.scss`、`store/modules/site.ts` | 左右分栏、左侧栏、导航、页尾与全局设计系统 |
| 模块 02 | 空间画廊 | `views/SpaceGalleryView.vue`、`components/gallery/`、`store/modules/gallery.ts`、`data/gallery.ts` | 12 张照片、区域筛选、照片计数 |
| 模块 03 | 房间详情 | `views/RoomDetailView.vue`、`store/modules/rooms.ts`、`data/rooms.ts` | 客厅 / 餐厅 / 厨房 / 书房的详情与组图 |
| 模块 04 | 关于这个家 | `views/AboutView.vue`、`data/about.ts` | 关于正文、引语、配图 |
| 模块 05 | 经历时间线 | `views/JourneyTimelineView.vue`、`store/modules/journey.ts`、`data/journey.ts` | 从拿钥匙到现在的关键节点 |
| 模块 06 | 联系表单 | `views/ContactFormView.vue`、`store/modules/contact.ts` | 联系信息与四步表单 |

页面中不出现模块编号或模块名称；模块归属可直接通过上述文件名和目录识别。原型的英文标签（如 `The house`、`About`）保持不变。

### 模块注释规范

每个模块的入口视图与 Vuex 模块顶部使用统一注释块，至少包含：

```text
模块 0X · 模块名称
模块职责：这个模块负责什么
入口路由 / 状态来源 / 数据来源 / 组成文件
文件名、文件作用
```

示例（空间画廊）：

```text
模块 02 · 空间画廊
模块职责：展示全部空间照片，按区域筛选，并跳转到对应房间详情。
入口路由：/
状态来源：Vuex gallery（activeFilter / filteredPhotos / photoCount）
数据来源：src/data/gallery.ts
组成文件：本视图、GalleryFilterChips、GalleryPhotoCard
```

即使页面不再展示模块标签，也能从文件名、目录和文件头注释快速定位模块边界。

---

## 三、路由

| 路径 | 页面 | 组件 |
| --- | --- | --- |
| `/` | 空间首页（画廊） | `SpaceGalleryView.vue` |
| `/space/living` | 客厅详情 | `RoomDetailView.vue` |
| `/space/dining` | 餐厅详情 | `RoomDetailView.vue` |
| `/space/kitchen` | 厨房详情 | `RoomDetailView.vue` |
| `/space/study` | 书房详情 | `RoomDetailView.vue` |
| `/about` | 关于 | `AboutView.vue` |
| `/journey` | 经历 | `JourneyTimelineView.vue` |
| `/contact` | 联系 | `ContactFormView.vue` |

房间详情页共用 `RoomDetailView`，通过路由参数 `id` 从 Vuex 中取对应房间；无效 id 自动回到首页。

---

## 四、Vuex 全局状态

| 命名空间 | 文件 | 存储内容 | 主要 getter / action |
| --- | --- | --- | --- |
| `site` | `src/store/modules/site.ts` | 品牌信息、导航、社交链接、联系页三列信息 | 无 |
| `gallery` | `src/store/modules/gallery.ts` | 12 张照片、当前筛选键 | `filteredPhotos`、`photoCount`、`setFilter` |
| `rooms` | `src/store/modules/rooms.ts` | 四个房间的完整详情 | `getRoomById`、`roomList` |
| `journey` | `src/store/modules/journey.ts` | 经历时间线节点 | `sortedEntries` |
| `contact` | `src/store/modules/contact.ts` | 当前步骤、表单内容、校验错误、完成态 | `progress`、`isLastStep`、`validate`、`next`、`back` |

联系表单流程：姓名（必填）→ 邮箱（格式校验）→ 主题（必选）→ 留言（选填）→ 提交成功态。进度条、返回按钮透明度、按钮文案会随步骤自动变化。

---

## 五、代码文件说明

### 根目录

| 文件 | 作用 |
| --- | --- |
| `package.json` | 项目依赖与 `dev / build / preview / type-check` 脚本 |
| `vite.config.ts` | Vite 配置：Vue 插件、`@` 路径别名、开发端口 |
| `tsconfig.json` | TypeScript 配置：严格模式、路径别名、Vuex 类型声明映射 |
| `index.html` | Vite 入口 HTML，包含站点标题、描述与 `#app` |
| `.gitignore` | 忽略依赖、构建产物与系统文件 |
| `README.md` | 本说明文档 |

### `src` 入口

| 文件 | 作用 |
| --- | --- |
| `src/main.ts` | 创建应用，注册 Vuex、路由，加载 Bootstrap、FontAwesome 与全局样式 |
| `src/App.vue` | 根组件，仅挂载全局布局 `AppShell` |
| `src/env.d.ts` | `.vue` 模块与 Vite 环境变量类型声明 |

### 路由与状态

| 文件 | 作用 |
| --- | --- |
| `src/router/index.ts` | 定义五个业务页面与动态房间路由、标题更新、滚动复位与 404 重定向 |
| `src/store/index.ts` | 创建 Vuex Store，注册五个命名空间模块，导出 `RootState` |
| `src/store/modules/site.ts` | 站点框架状态模块 |
| `src/store/modules/gallery.ts` | 空间画廊状态模块 |
| `src/store/modules/rooms.ts` | 房间详情状态模块 |
| `src/store/modules/journey.ts` | 经历时间线状态模块 |
| `src/store/modules/contact.ts` | 联系表单状态模块（含校验与提交流程） |

### 类型、数据与工具

| 文件 | 作用 |
| --- | --- |
| `src/types/index.ts` | 照片、房间、经历、导航、联系信息等业务类型 |
| `src/utils/assets.ts` | `imageUrl()`：统一拼接 `public/images` 资源地址 |
| `src/data/site.ts` | 品牌信息、导航、社交链接、联系页信息、表单主题选项 |
| `src/data/gallery.ts` | 首页 12 张照片与筛选项数据 |
| `src/data/rooms.ts` | 客厅 / 餐厅 / 厨房 / 书房的文案、图片、数据与下一页关系 |
| `src/data/journey.ts` | 经历时间线数据 |
| `src/data/about.ts` | 关于页正文、引语与配图数据 |

### 布局组件

| 文件 | 作用 |
| --- | --- |
| `src/components/layout/AppShell.vue` | 全局骨架：左侧栏 + 主内容区 + `<RouterView>` |
| `src/components/layout/SiteRail.vue` | 左侧栏：Logo、简介、导航、社交链接、版权 |

### 公共组件

| 文件 | 作用 |
| --- | --- |
| `src/components/common/PageFooter.vue` | 页面底部发丝线横条与跳转链接 |
| `src/components/common/PhotoFrame.vue` | 统一 3:4 图片框、懒加载与裁切 |
| `src/components/common/QuoteBlock.vue` | 暖橙竖线引语块，支持紧凑字号 |

### 画廊组件

| 文件 | 作用 |
| --- | --- |
| `src/components/gallery/GalleryFilterChips.vue` | 全部 / 客厅 / 餐厅 / 厨房 / 书房筛选按钮 |
| `src/components/gallery/GalleryPhotoCard.vue` | 单张照片卡片，悬浮显示说明，点击进入房间 |

### 页面视图

| 文件 | 作用 |
| --- | --- |
| `src/views/SpaceGalleryView.vue` | 首页：页头、筛选、照片网格、页尾 |
| `src/views/RoomDetailView.vue` | 房间详情：主图、说明、数据、组图、引语、下一间 |
| `src/views/AboutView.vue` | 关于页：正文、主图、引语、三图 |
| `src/views/JourneyTimelineView.vue` | 经历页：时间线列表 |
| `src/views/ContactFormView.vue` | 联系页：联系信息 + 四步表单 + 完成态 |

### 样式与资源

| 文件 | 作用 |
| --- | --- |
| `src/styles/main.scss` | 全局设计系统：变量、骨架、排版、照片、筛选、房间、引语、动效、响应式 |
| `src/assets/fonts/inter-latin.woff2` | Inter 西文字体，来源于原型资源 |
| `public/images/*.jpg` | 12 张空间照片，复制自 `02_高保真原型/assets/img` |
| `public/images/joey-lau-logo.png`、`joey-lau-logo@2x.png` | 品牌 Logo 与 2 倍图 |

---

## 六、还原说明

- **布局**：`shell` 为 272px 左栏 + 自适应内容区，最大宽度 1300px，栏间距 76px；窄屏下自动变为上下结构。
- **底部对齐**：左栏顶部导航吸顶，底部联系方式与版权行吸附视口底部；页面滚动到底部时，版权行与右侧页脚处于同一水平线，文字中线精确对齐。
- **视觉**：色彩取自原型 `ink / ink2 / muted / faint / line / paper / warm / accent`；正文使用 Inter + PingFang SC。
- **交互**：照片悬浮缩放与渐变遮罩、导航发丝线、页面入场 `rise` 动画、表单进度条、错误提示、返回按钮透明度。
- **Bootstrap**：全局引入 Bootstrap 5，在其 Reboot 与 CSS 变量基础上叠加本项目的设计系统，并使用其工具类处理通用布局与响应式。
- **矮屏适配**：沿用原型的 820px / 680px 高度断点，收紧左栏与主内容上下留白。

---

## 七、素材来源

图片、Logo 与字体均复制自 `../02_高保真原型/assets`，文案与页面结构依据 `../02_高保真原型/pages` 还原。
