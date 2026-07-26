<script setup>
import { computed, onUnmounted, ref } from 'vue'
import UniIcons from '@dcloudio/uni-ui/lib/uni-icons/uni-icons.vue'
import AppSystemMenu from './AppSystemMenu.vue'

const props = defineProps({
  enableSystemMenu: {
    type: Boolean,
    default: false
  }
})

const navigationItems = [
  { path: '/pages/index/index', icon: 'home', label: '首页' },
  { path: '/pages/tasks/tasks', icon: 'list', label: '组件' },
  { path: '/pages/profile/profile', icon: 'map', label: '布局' }
]

const currentPath = ref('/pages/index/index')
const currentTitle = ref('')

const activeItem = computed(() => navigationItems.find((item) => item.path === currentPath.value))
const isNavigationPage = computed(() => Boolean(activeItem.value))
const pageTitle = computed(() => currentTitle.value || activeItem.value?.label || '页面详情')
const shouldShowSystemMenu = computed(() => props.enableSystemMenu && isNavigationPage.value)

function updateCurrentPath() {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1]
  currentPath.value = currentPage ? `/${currentPage.route}` : '/pages/index/index'
  currentTitle.value = currentPage?.$page?.meta?.navigationBarTitleText || ''
}

// 在组件创建时立即读取路由，避免页面切换期间因空路由短暂显示返回按钮。
updateCurrentPath()

function navigateTo(path) {
  if (path === currentPath.value) return

  uni.reLaunch({ url: path })
}

function navigateBack() {
  const pages = getCurrentPages()
  if (pages.length > 1) {
    uni.navigateBack()
    return
  }

  uni.reLaunch({ url: '/pages/index/index' })
}

onUnmounted(() => {
  currentPath.value = ''
  currentTitle.value = ''
})
</script>

<template>
  <view class="app-navigation" :class="{ 'is-detail-page': !isNavigationPage }">
    <view class="custom-title-bar">
      <view class="title-side title-left-side">
        <view v-if="!isNavigationPage" class="title-back-button" @click="navigateBack">
          <text class="title-back-icon">‹</text>
        </view>
        <AppSystemMenu v-if="shouldShowSystemMenu" />
      </view>
      <text class="custom-title">{{ pageTitle }}</text>
      <view class="title-side" />
    </view>

    <view class="navigation-brand">
      <image class="brand-logo" src="/static/app-logo.png" mode="aspectFit" />
      <view>
        <text class="brand-title">界面演示</text>
        <text class="brand-subtitle">跨端工作台</text>
      </view>
    </view>

    <view class="navigation-links">
      <view
        v-for="item in navigationItems"
        :key="item.path"
        class="navigation-item"
        :class="{ 'is-active': item.path === currentPath }"
        @click="navigateTo(item.path)"
      >
        <UniIcons class="navigation-icon" :type="item.icon" :size="22" :color="item.path === currentPath ? 'var(--primary-color)' : 'var(--text-color)'" />
        <text class="navigation-label">{{ item.label }}</text>
      </view>
    </view>

    <view v-if="shouldShowSystemMenu" class="sidebar-system-menu">
      <AppSystemMenu />
    </view>
  </view>
</template>