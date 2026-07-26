# UniApp 响应式界面演示

一个基于 Vue 3 与 Vite 的 UniApp 标准界面演示，支持编译为 H5 网页和微信小程序。页面可通过移动端标题栏或桌面端侧边栏底部右侧的图标菜单选择跟随系统、深色或浅色模式，选择结果会本地保存并在下次启动时自动恢复；应用依据设备尺寸呈现不同导航：移动端主导航页面显示底部 TabBar 与自定义标题栏，非主导航页面仅显示带返回操作的标题栏；桌面端始终显示左侧边栏。

## 环境

- Node.js 18 或以上
- npm
- 微信开发者工具（预览或上传微信小程序时需要）

## 安装依赖

```bash
npm install
```

## H5 网页

```bash
npm run dev:h5
```

构建生产文件：

```bash
npm run build:h5
```

## 微信小程序

开发构建：

```bash
npm run dev:mp-weixin
```

该命令默认会持续监听文件变更并增量输出到 `dist/dev/mp-weixin`，无需添加 `--watch` 参数。请在微信开发者工具中手动导入该目录；开启开发者工具的“自动编译”后，保存源码即可同步预览变更。请在 `src/manifest.json` 的 `mp-weixin.appid` 中填写实际的小程序 AppID。

生产构建：

```bash
npm run build:mp-weixin
```

## 目录说明

- `src/components/AppNavigation.vue`：跨端响应式导航与标题栏组件；自动读取当前页面路由及 `pages.json` 页面标题，`enableSystemMenu` 启用移动端标题栏左侧与 H5 宽屏侧边栏底部的透明系统菜单图标入口；底部导航使用 `uni-icons` 图标；移动端固定在底部并适配安全区，H5 宽屏固定在左侧。
- `src/components/AppSystemMenu.vue`：独立的系统菜单组件，使用 `gear` 图标提供跟随系统、深色、浅色模式选择；在 H5 侧边栏底部右侧以图标入口呈现。
- `src/static/app-logo.png`：应用品牌徽标资源，用于 H5 宽屏侧边栏的品牌区域。
- `src/components/AppPageLayout.vue`：所有演示页的共享布局容器，统一传递设备状态栏高度，并通过 `enableSystemMenu` 向导航组件传递系统菜单开关。
- `src/pages/index/index.vue`：首页，展示导航模式与演示入口；使用 `enable-system-menu` 启用标题栏系统菜单。
- `src/pages/tasks/tasks.vue`：组件演示页，支持切换组件选中状态。
- `src/pages/profile/profile.vue`：布局演示页，展示信息卡片与统计栅格。
- `src/pages/detail/detail.vue`：非主导航详情页，演示移动端标题栏返回操作。
- `src/App.vue`：应用全局样式与生命周期入口。
- `src/styles/theme.scss`：跨端主题、导航、页面布局与响应式规则。
- `src/utils/navigation.js`：通过 `uni.getSystemInfoSync()` 获取运行时状态栏高度，供自定义标题栏和页面内容使用。
- `docs/uni-icons.md`：项目当前 `uni-icons` 版本支持的图标类型参考及导航使用规则。
- `src/utils/theme.js`：颜色模式状态管理；支持跟随系统、深色与浅色模式，将用户选择保存至 `app-theme-mode`；解析后的主题统一应用至布局，小程序手动浅色模式不会受系统深色模式影响，并在 H5 同步根节点主题状态。
- `src/pages.json`：页面路由配置；`globalStyle` 统一启用自定义导航，由共享导航组件提供标题栏与导航界面。
- `src/manifest.json`：跨端配置；H5 使用自定义导航模式，不渲染内置 `uni-page-head`。
- `vite.config.js`：Vite 与 UniApp 插件配置。
