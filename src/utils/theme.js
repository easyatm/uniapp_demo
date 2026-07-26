import { computed, ref } from 'vue'

const themeStorageKey = 'app-theme-mode'
const validThemeModes = ['system', 'dark', 'light']
const themeMode = ref('system')
const systemTheme = ref('light')
let mediaQuery

export const themeClass = computed(() => {
  const activeTheme = themeMode.value === 'system' ? systemTheme.value : themeMode.value
  return `app-theme-${activeTheme}`
})

function getSystemTheme() {
  try {
    return uni.getSystemInfoSync().theme === 'dark' ? 'dark' : 'light'
  } catch (error) {
    console.warn('读取系统颜色模式失败', error)
    return 'light'
  }
}

function applyH5Theme() {
  // #ifdef H5
  if (typeof document === 'undefined') return

  const currentTheme = themeMode.value === 'system' ? systemTheme.value : themeMode.value
  document.documentElement.dataset.theme = currentTheme
  // #endif
}

function readStoredThemeMode() {
  try {
    const storedMode = uni.getStorageSync(themeStorageKey)
    return validThemeModes.includes(storedMode) ? storedMode : 'system'
  } catch (error) {
    console.warn('读取颜色模式偏好失败', error)
    return 'system'
  }
}

function persistThemeMode(mode) {
  try {
    uni.setStorageSync(themeStorageKey, mode)
  } catch (error) {
    console.warn('保存颜色模式偏好失败', error)
  }
}

export function setThemeMode(mode) {
  if (!validThemeModes.includes(mode)) return

  themeMode.value = mode
  persistThemeMode(mode)
  applyH5Theme()
}

export function getThemeMode() {
  return themeMode.value
}

// H5 主动同步系统主题，避免个别浏览器对 CSS 媒体查询更新不及时。
export function setupSystemTheme() {
  themeMode.value = readStoredThemeMode()
  systemTheme.value = getSystemTheme()
  applyH5Theme()

  // #ifdef H5
  if (typeof window === 'undefined') return

  mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  const applyTheme = (event) => {
    systemTheme.value = event.matches ? 'dark' : 'light'
    if (themeMode.value === 'system') applyH5Theme()
  }

  applyTheme(mediaQuery)
  mediaQuery.addEventListener?.('change', applyTheme)
  // #endif
}