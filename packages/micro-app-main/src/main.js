import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import '@shared/assets/style/index.css'
import microApp from '@micro-zoe/micro-app'

bootstrap()

function bootstrap() {
  const { app } = _createApp()
  registerMicroApps()
}

function _createApp() {
  const app = createApp(App)
  app.use(createPinia())
  app.use(router)

  app.mount('#base-app')
  return { app }
}

/**
 * 注册 micro-app
 */
function registerMicroApps() {
  microApp.start({
    // 路由模式
    'router-mode': 'native-scope',
    // 全局开启iframe沙箱，默认为false
    iframe: true,
    //document.title 执行
    customProxyDocumentProperties: new Map([['title', (value) => {}]]),
  })
}
