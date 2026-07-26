<script setup>
import AppPageLayout from '../../components/AppPageLayout.vue'
</script>

<template>
  <AppPageLayout>
      <view class="page-heading">
        <text class="eyebrow">响应式布局</text>
        <text class="page-title">信息与栅格组合</text>
        <text class="page-description">使用通用卡片展示摘要信息，适配不同屏幕尺寸。</text>
      </view>

      <view class="profile-card">
        <view class="profile-avatar">UI</view>
        <view class="profile-info">
          <text class="profile-name">展示信息卡片</text>
          <text class="profile-email">统一间距、层级与主题颜色</text>
        </view>
      </view>

      <view class="stat-grid">
        <view class="stat-card">
          <text class="stat-value">3</text>
          <text class="stat-label">演示页面</text>
        </view>
        <view class="stat-card">
          <text class="stat-value">2</text>
          <text class="stat-label">导航形态</text>
        </view>
      </view>
  </AppPageLayout>
</template>