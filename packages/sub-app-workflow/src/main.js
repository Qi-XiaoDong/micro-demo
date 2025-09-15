import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import '@shared/assets/style/index.css'
import router from './router'

bootstrap()

function bootstrap() {
  const { app } = _createApp()
  window.__MICRO_APP_ENVIRONMENT__ ? initMicroApp(app) : null
}

function _createApp() {
  const app = createApp(App)

  app.use(createPinia())
  app.use(router)

  app.mount('#app')
  return { app }
}

function initMicroApp(app) {
  window.unmount = () => {
    app.unmount()
  }
}
