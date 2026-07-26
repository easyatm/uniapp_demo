<script setup>
import { computed } from 'vue'
import AppNavigation from './AppNavigation.vue'
import { getNavigationLayoutStyle } from '../utils/navigation'
import { themeClass } from '../utils/theme'

defineProps({
  enableSystemMenu: {
    type: Boolean,
    default: false
  }
})

const navigationLayoutStyle = getNavigationLayoutStyle()
const appThemeClass = computed(() => themeClass.value)
</script>

<template>
  <view class="app-shell" :class="appThemeClass" :style="navigationLayoutStyle">
    <AppNavigation :enable-system-menu="enableSystemMenu" />
    <main class="app-main">
      <slot />
    </main>
  </view>
</template>