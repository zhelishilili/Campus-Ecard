<template>
  <view class="container">
    <!-- 活动列表 -->
    <view class="activity-list">
      <!-- 活动1：人工智能交流大会 -->
      <view class="activity-item" @click="navigateToDetail('activity1')">
        <view class="activity-left">
          <image class="activity-image" src="/static/images/icons/图片 3 1pKQ6Jg@1x.png" mode="aspectFill"></image>
        </view>
        <view class="activity-middle">
          <text class="activity-name">人工智能交流大会</text>
        </view>
        <view class="activity-right">
          <text class="arrow">›</text>
        </view>
      </view>

      <!-- 活动2：一卡通创新大赛 -->
      <view class="activity-item" @click="navigateToDetail('activity2')">
        <view class="activity-left">
          <image class="activity-image" src="/static/images/icons/图片 2 U0lnCAl@1x.png" mode="aspectFill"></image>
        </view>
        <view class="activity-middle">
          <text class="activity-name">一卡通创新大赛</text>
        </view>
        <view class="activity-right">
          <text class="arrow">›</text>
        </view>
      </view>

      <!-- 活动3：歌唱比赛 -->
      <view class="activity-item" @click="navigateToDetail('activity3')">
        <view class="activity-left">
          <image class="activity-image" src="/static/images/icons/图片 mbIQKTS@1x.png" mode="aspectFill"></image>
        </view>
        <view class="activity-middle">
          <text class="activity-name">歌唱比赛</text>
        </view>
        <view class="activity-right">
          <text class="arrow">›</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      activities: {
        activity1: {
          name: '人工智能交流大会',
          status: 'notApplied',
          pagePath: '/pages/service/enroll/peo/peo'
        },
        activity2: {
          name: '一卡通创新大赛',
          status: 'notApplied',
          pagePath: '/pages/service/enroll/cardId/cardId'
        },
        activity3: {
          name: '歌唱比赛',
          status: 'expired',
          pagePath: '/pages/service/enroll/singSong/singSong'
        }
      }
    }
  },
  
  methods: {
    navigateToDetail(activityId) {
      const activity = this.activities[activityId]
      if (activity && activity.pagePath) {
        uni.navigateTo({
          url: activity.pagePath
        })
      } else {
        uni.showToast({
          title: '页面跳转失败',
          icon: 'none'
        })
      }
    }
  }
}
</script>

<style>
.container {
  padding: 0;
  background-color: #f8f8f8;
  min-height: 100vh;
}

.activity-list {
  padding: 25rpx;
}

.activity-item {
  display: flex;
  align-items: center;
  background-color: #fff;
  border-radius: 15rpx;
  padding: 30rpx 25rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.04);
}

.activity-left {
  margin-right: 25rpx;
}

.activity-image {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50rpx;
}

.activity-middle {
  flex: 1;
}

.activity-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  display: block;
}

.activity-right {
  margin-left: 20rpx;
}

.arrow {
  font-size: 48rpx;
  color: #ccc;
  font-weight: bold;
}

.activity-item:active {
  background-color: #f5f5f5;
  transform: scale(0.98);
  transition: all 0.1s ease;
}
</style>