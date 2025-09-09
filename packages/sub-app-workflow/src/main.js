import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

bootstrap()

function bootstrap() {
  const { app } = _createApp()

  // 微前端环境下，注册卸载函数
  if (window.__MICRO_APP_ENVIRONMENT__) {
    window.unmount = () => {
      app.unmount()
    }
  }
}

function _createApp() {
  const app = createApp(App)

  app.use(createPinia())
  app.use(router)

  app.mount('#app')
  return { app }
}
