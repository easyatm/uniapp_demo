<script>
export default {
  onLaunch() {
    console.log('应用已启动')
  }
}
</script>

<style lang="scss">
@use "@/styles/theme.scss";

html,
body,
#app,
page {
  min-height: 100%;
  background: var(--page-background);
  color: var(--title-color);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
}
</style>
