<script>
export default {
  async onLaunch() {
    // 登录成功后拉未读
    await this.$store.dispatch('getUnread')
    this.setRedDot()
  },
  methods: {
    setRedDot() {
      const unread = this.$store.state.unread
      if (unread > 0) {
        uni.showTabBarRedDot({ index: 2 })   // 消息页
      } else {
        uni.hideTabBarRedDot({ index: 2 })
      }
    }
  }
}
</script>