<template>
  <view>
    <!-- 只需要保留副导航栏部分 -->
    <view v-if="currentPath === 'pages/service/service'" class="sub-tabs">
      <view 
        v-for="tab in subTabs" 
        :key="tab.key"
        :class="['sub-tab', { active: currentSubTab === tab.key }]" 
        @click="switchSubTab(tab.key)"
      >
        {{ tab.name }}
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'SubTabBar',
  props: {
    currentSubTab: {
      type: String,
      default: 'signup'
    }
  },
  data() {
    return {
      subTabs: [
        { key: 'signup', name: '报名' },
        { key: 'attendance', name: '签到' },
        { key: 'activity', name: '活动' },
        { key: 'schedule', name: '课表' },
        { key: 'meal', name: '用餐' }
      ]
    }
  },
  computed: {
    currentPath() {
      const pages = getCurrentPages()
      const currentPage = pages[pages.length - 1]
      return currentPage ? currentPage.route : ''
    }
  },
  methods: {
    switchSubTab(subTab) {
      this.$emit('update:currentSubTab', subTab)
    }
  }
}
</script>

<style scoped>
.sub-tabs {
  display: flex;
  justify-content: space-around;
  padding: 8px 0;
  border-top: 1px solid #e0e0e0;
  background-color: #f8f8f8;
  position: fixed;
  bottom: 50px; /* 根据实际TabBar高度调整 */
  left: 0;
  width: 100%;
  z-index: 998;
}

.sub-tab {
  flex: 1;
  text-align: center;
  font-size: 14px;
  color: #666666;
  position: relative;
  padding: 8px 0;
}

.sub-tab.active {
  color: #007AFF;
  font-weight: bold;
}

.sub-tab.active::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 2px;
  background-color: #007AFF;
}
</style>