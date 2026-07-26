<script setup>
import { computed, ref } from 'vue'
import AppPageLayout from '../../components/AppPageLayout.vue'

const examples = ref([
  { id: 1, title: '信息卡片', tag: '基础', selected: false },
  { id: 2, title: '状态标签', tag: '展示', selected: false },
  { id: 3, title: '主题配色', tag: '样式', selected: true }
])

const selectedCount = computed(() => examples.value.filter((example) => example.selected).length)

function toggleExample(example) {
  example.selected = !example.selected
}

function openDetail() {
  uni.navigateTo({ url: '/pages/detail/detail' })
}
</script>

<template>
  <AppPageLayout>
      <view class="page-heading">
        <text class="eyebrow">基础组件</text>
        <text class="page-title">可交互的组件状态</text>
        <text class="page-description">已选中 {{ selectedCount }} / {{ examples.length }} 个演示项目。</text>
      </view>

      <view class="task-list">
        <view v-for="example in examples" :key="example.id" class="task-item" :class="{ 'is-done': example.selected }" @click="toggleExample(example)">
          <view class="task-check">{{ example.selected ? '✓' : '' }}</view>
          <view class="task-content">
            <text class="task-title">{{ example.title }}</text>
            <text class="task-tag">{{ example.tag }}</text>
          </view>
          <text class="task-action">{{ example.selected ? '已选中' : '未选中' }}</text>
        </view>
      </view>

      <view class="detail-link" @click="openDetail">
        <text>打开组件详情页</text>
        <text>›</text>
      </view>
  </AppPageLayout>
</template>