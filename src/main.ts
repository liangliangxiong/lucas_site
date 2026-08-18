import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// 全局样式与 Animal Island Vue UI 的基础样式，只在应用入口加载一次。
import './styles/style.css'
import 'animal-island-vue/style'

const app = createApp(App)

app.use(router)

app.mount('#app')
