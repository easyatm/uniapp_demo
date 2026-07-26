// 从运行时设备信息读取状态栏高度，避免依赖模拟器与真机表现不一致的 CSS 安全区变量。
export function getNavigationLayoutStyle() {
  let statusBarHeight = 0

  try {
    statusBarHeight = uni.getSystemInfoSync().statusBarHeight || 0
  } catch (error) {
    console.warn('读取状态栏高度失败', error)
  }

  return {
    '--app-status-bar-height': `${statusBarHeight}px`
  }
}
