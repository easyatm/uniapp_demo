<script setup>
import AppPageLayout from '../../components/AppPageLayout.vue'

const quickLinks = [
  { title: '组件演示', description: '查看卡片、标签和状态交互', path: '/pages/tasks/tasks', icon: '▣' },
  { title: '布局演示', description: '查看统计信息与响应式栅格', path: '/pages/profile/profile', icon: '▤' }
]

function navigateTo(path) {
  uni.reLaunch({ url: path })
}
</script>

<template>
  <AppPageLayout enable-system-menu>
    <view class="welcome-card">
      <text class="eyebrow">跨端导航演示</text>
      <text class="welcome-title">一套界面，多端呈现</text>
      <text class="welcome-description">移动端展示底部导航和安全区标题栏，桌面端自动切换为左侧边栏。</text>
    </view>

    <view class="quick-link-grid">
      <view v-for="link in quickLinks" :key="link.path" class="quick-link-card" @click="navigateTo(link.path)">
        <text class="quick-link-icon">{{ link.icon }}</text>
        <view>
          <text class="quick-link-title">{{ link.title }}</text>
          <text class="quick-link-description">{{ link.description }}</text>
        </view>
        <text class="quick-link-arrow">›</text>
      </view>
    </view>
  </AppPageLayout>
</template>
