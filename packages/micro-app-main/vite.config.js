import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// 独立 Vite 配置：该应用可自由调整，不再依赖共享文件
export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd())
  console.log('env', env)
  const { VITE_APP_PORT } = env
  return {
    plugins: [vue(), vueDevTools()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      host: true,
      port: Number(VITE_APP_PORT),
      trictPort: true,
    },
    build: {
      sourcemap: true,
    },
  }
})
