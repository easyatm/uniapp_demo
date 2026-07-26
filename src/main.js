import App from './App.vue'
import { createSSRApp } from 'vue'
import { setupSystemTheme } from './utils/theme'

export function createApp() {
  setupSystemTheme()
  const app = createSSRApp(App)
  return { app }
}
