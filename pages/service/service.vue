<template>
  <view class="service-container">
    <!-- 副标题导航 -->
    <view class="sub-tabs">
      <view 
        v-for="(tab, index) in tabs" 
        :key="index" 
        :class="['tab-item', currentTab === index ? 'active' : '']"
        @click="switchTab(index)"
      >
        {{ tab }}
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="content-area">
      <!-- 报名 -->
      <Enroll v-if="currentTab === 0" :eventList="enrollData" />

      <!-- 签到 -->
      <SignIn v-if="currentTab === 1" />

      <!-- 活动 -->
      <Activity v-if="currentTab === 2" />

      <!-- 用餐 -->
      <Dining v-if="currentTab === 3" />

      <!-- 课表 -->
      <Timetable v-if="currentTab === 4" />
    </view>
  </view>
</template>

<script>
import Activity from './activity/activity.vue';
import Dining from './dining/dining.vue';
import Enroll from './enroll/enroll.vue';
import SignIn from './sign-in/sign-in.vue';
import Timetable from './timetable/timetable.vue';

export default {
  components: {
    Activity,
    Dining,
    Enroll,
    SignIn,
    Timetable,
  },
  data() {
    return {
      tabs: ['报名', '签到', '活动', '用餐', '课表'],
      currentTab: 0, // 默认选中第一个副标题
      enrollData: [], // 报名数据
    };
  },
  methods: {
    switchTab(index) {
      this.currentTab = index;
    },
    // 获取报名数据
    async fetchEnrollData() {
      try {
        const res = await uni.request({
          // url: 'https://your-api.com/enroll-list', // 替换为你的接口地址
          method: 'GET',
        });
        if (res.statusCode === 200) {
          this.enrollData = res.data; // 将接口数据赋值给 enrollData
        } else {
          console.error('获取报名数据失败', res);
        }
      } catch (error) {
        console.error('请求异常', error);
      }
    },
  },
  mounted() {
    this.fetchEnrollData(); // 页面加载时获取数据
  },
};
</script>

<style>
.service-container {
  padding: 20px;
}

.sub-tabs {
  display: flex;
  justify-content: space-around;
  margin-bottom: 20px;
}

.tab-item {
  padding: 10px;
  font-size: 16px;
  cursor: pointer;
}

.tab-item.active {
  color: #007aff;
  border-bottom: 2px solid #007aff;
}

.content-area {
  padding: 0px;
  background-color: #f5f5f5;
  border-radius: 8px;
}
</style>
