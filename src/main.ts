/**
 * 文件名：main.ts
 * 所属模块：工程入口
 * 作用：创建 Vue 应用，注册 Vuex 与路由，并按顺序加载 Bootstrap、FontAwesome 与全局设计系统样式。
 */
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import 'bootstrap/dist/css/bootstrap.min.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import './styles/main.scss'

createApp(App).use(store).use(router).mount('#app')
