<script setup>
import { ref } from 'vue'
import UniIcons from '@dcloudio/uni-ui/lib/uni-icons/uni-icons.vue'
import { getThemeMode, setThemeMode } from '../utils/theme'

const systemMenuVisible = ref(false)
const systemMenuItems = [
  { value: 'system', label: '跟随系统' },
  { value: 'dark', label: '深色' },
  { value: 'light', label: '浅色' }
]

function toggleMenu() {
  systemMenuVisible.value = !systemMenuVisible.value
}

function closeMenu() {
  systemMenuVisible.value = false
}

function selectThemeMode(mode) {
  setThemeMode(mode)
  closeMenu()
}
</script>

<template>
  <view class="app-system-menu">
    <view class="title-icon-button" @click="toggleMenu">
      <UniIcons type="gear" :size="22" color="var(--title-color)" />
    </view>

    <view v-if="systemMenuVisible" class="system-menu-mask" @click="closeMenu" />
    <view v-if="systemMenuVisible" class="system-menu">
      <view
        v-for="item in systemMenuItems"
        :key="item.value"
        class="system-menu-item"
        :class="{ 'is-active': item.value === getThemeMode() }"
        @click="selectThemeMode(item.value)"
      >
        <text>{{ item.label }}</text>
        <text v-if="item.value === getThemeMode()" class="system-menu-check">✓</text>
      </view>
    </view>
  </view>
</template>
