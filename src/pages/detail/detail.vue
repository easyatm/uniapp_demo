<script setup>
import AppPageLayout from '../../components/AppPageLayout.vue'
</script>

<template>
  <AppPageLayout>
      <view class="page-heading">
        <text class="eyebrow">详情页演示</text>
        <text class="page-title">这是一个标准详情页面</text>
        <text class="page-description">该页面不在主导航中，因此自定义标题栏会显示接近原生样式的返回操作。</text>
      </view>

      <view class="detail-card">
        <text class="detail-title">组件详情内容</text>
        <text class="detail-meta">演示 · 通用信息</text>
        <text class="detail-content">此页面用于展示非主导航页面的返回行为，以及自定义标题栏、内容卡片和安全区留白的组合效果。</text>
      </view>
  </AppPageLayout>
</template>