import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import microApp from '@micro-zoe/micro-app'
const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

microApp.start({
  'router-mode': 'native-scope',
  iframe: true, // 全局开启iframe沙箱，默认为false
})
