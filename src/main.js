import { createApp } from 'vue'
import { createPinia } from 'pinia'
import 'element-plus/dist/index.css'
import ElementPlus from 'element-plus'
import App from './App.vue'
import router from './router'
import '@/assets/main.scss'
const app = createApp(App)
import VueTyped from 'vue3-typed-js';
app.use(createPinia())
app.use(router)
app.mount('#app')
app.use(ElementPlus)
app.use(VueTyped);