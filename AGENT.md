# 项目说明

修改项目功能或结构时，必须同步更新本文件、`README.md` 与相关测试文件。

- `src/components/AppNavigation.vue`：跨端响应式导航与标题栏；自动读取当前页面路由及 `pages.json` 配置的标题，导航图标使用官方 `uni-icons`；`enableSystemMenu` 为 `true` 时，在移动端主导航页面标题栏左侧加载系统菜单组件，并在 H5 宽屏侧边栏底部右侧提供紧凑的图标入口，默认透明、鼠标悬停显示主题弱强调背景；移动端仅主导航页面呈现适配安全区的底部 TabBar，选中项仅改变图标与文字颜色；非主导航页面仅显示返回标题栏；H5 宽屏始终呈现左侧边栏。
- `src/components/AppSystemMenu.vue`：系统菜单组件；使用 `gear` 图标打开菜单，提供跟随系统、深色、浅色颜色模式切换，可嵌入移动端标题栏或 H5 侧边栏。
- `src/static/app-logo.png`：应用品牌徽标资源，在 H5 宽屏侧边栏品牌区域显示。
- `src/components/AppPageLayout.vue`：统一的页面布局容器，负责向导航和页面内容传递一次性读取的运行时状态栏高度；通过 `enableSystemMenu` 将系统菜单开关传递给导航组件。
- `src/pages/index/index.vue`：首页演示页面，提供组件与布局演示入口，并通过 `enable-system-menu` 启用标题栏系统菜单。
- `src/pages/tasks/tasks.vue`：组件演示页面，维护演示项的选中状态。
- `src/pages/profile/profile.vue`：布局演示页面，展示信息卡片与统计栅格。
- `src/pages/detail/detail.vue`：详情演示页面，不属于主导航，用于展示标题栏返回操作。
- `src/App.vue`：UniApp 应用入口的全局生命周期与通用样式。
- `src/styles/theme.scss`：全局可复用主题、配色、页面布局和响应式规则；适配系统浅色和深色模式，并定义导航系统菜单样式。
- `src/utils/theme.js`：管理跟随系统、深色与浅色三种颜色模式；通过 `uni` 本地存储以 `app-theme-mode` 保存和恢复用户偏好；始终将解析后的实际主题写入布局主题类，避免微信小程序的系统深色媒体规则覆盖手动浅色模式；H5 同步将实际主题写入根节点的 `data-theme` 属性。
- `src/utils/navigation.js`：通过 `uni.getSystemInfoSync()` 获取设备 `statusBarHeight` 并生成导航布局变量。
- `docs/uni-icons.md`：项目当前 `@dcloudio/uni-ui` 版本支持的 `uni-icons` 类型清单；新增或修改导航图标前必须先查阅此文件。
- `src/main.js`：Vue 3 UniApp 应用创建入口。
- `src/pages.json`：首页、组件、布局、详情的页面列表与路由配置；`globalStyle.navigationStyle` 统一启用自定义导航，由 `AppNavigation.vue` 提供标题栏与导航界面。
- `src/manifest.json`：应用元信息与跨端构建设置；H5 使用自定义导航模式，微信小程序保留原生导航栏；发布时应填写真实的微信 AppID。
- `vite.config.js`：Vite 的 UniApp 构建插件配置。
- `package.json`：依赖与 H5、微信小程序构建脚本；包含 `@dcloudio/uni-ui` 的 `uni-icons` 组件依赖；`dev:mp-weixin` 默认使用监听模式持续增量输出小程序构建结果，不支持额外的 `--watch` 参数。

## 跨端界面规则

- 移动端页面的自定义标题栏、底部导航和页面内容必须预留安全区：顶部标题栏须通过 `uni.getSystemInfoSync().statusBarHeight` 获取真实状态栏高度，并经 `AppPageLayout.vue` 写入 `--app-status-bar-height`，不得依赖模拟器可能失真的 CSS 顶部安全区变量；标题操作区采用原生固定 `44px` 高度，不能使用会随屏宽变化的 `rpx`；底部导航使用 `constant(safe-area-inset-bottom)`、`env(safe-area-inset-bottom)` 适配手势区域，避免被刘海、挖孔、状态栏或底部手势区域遮挡；底部导航的操作区应贴近安全区上沿，避免在 iPhone 上出现过大的额外底部留白。
- 设计或修改移动端 UI 时，必须同时检查顶部与底部安全区，以及 H5 宽屏下的侧边栏布局。
