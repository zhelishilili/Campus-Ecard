<template>
  <view class="container">

    <!-- 表单内容 -->
    <view class="form-container">
      <!-- 1. 活动名称 -->
      <view class="form-item">
        <text class="item-number">1.</text>
        <view class="item-content">
          <text class="item-title">活动名称</text>
          <input class="item-input" placeholder="请输入" v-model="formData.name" />
        </view>
      </view>

      <!-- 2. 活动时间 -->
      <view class="form-item">
        <text class="item-number">2.</text>
        <view class="item-content">
          <text class="item-title">活动时间</text>
          <input class="item-input" placeholder="请输入" v-model="formData.time" />
        </view>
      </view>

      <!-- 3. 参加人员 -->
      <view class="form-item">
        <text class="item-number">3.</text>
        <view class="item-content">
          <text class="item-title">参加人员</text>
          <input class="item-input" placeholder="请输入" v-model="formData.participants" />
        </view>
      </view>

      <!-- 4. 活动内容 -->
      <view class="form-item">
        <text class="item-number">4.</text>
        <view class="item-content">
          <text class="item-title">活动内容</text>
          <textarea class="item-textarea" placeholder="请输入" v-model="formData.content"></textarea>
        </view>
      </view>

      <!-- 5. 活动奖品 -->
      <view class="form-item">
        <text class="item-number">5.</text>
        <view class="item-content">
          <text class="item-title">活动奖品</text>
          <input class="item-input" placeholder="请输入" v-model="formData.prize" />
        </view>
      </view>
    </view>

    <!-- 分割线 -->
    <view class="divider"></view>

    <!-- 提交按钮 -->
    <view class="submit-section">
      <button class="submit-btn" @click="submitActivity">提交活动</button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      formData: {
        name: '',
        time: '',
        participants: '',
        content: '',
        prize: ''
      }
    }
  },
  
  methods: {
    submitActivity() {
      // 简单的表单验证
      if (!this.formData.name) {
        uni.showToast({
          title: '请输入活动名称',
          icon: 'none'
        })
        return
      }
      
      if (!this.formData.time) {
        uni.showToast({
          title: '请输入活动时间',
          icon: 'none'
        })
        return
      }
      
      if (!this.formData.content) {
        uni.showToast({
          title: '请输入活动内容',
          icon: 'none'
        })
        return
      }

      // 保存活动数据
      const activities = uni.getStorageSync('userActivities') || []
      const newActivity = {
        id: Date.now(),
        ...this.formData,
        createTime: new Date(),
        status: 'pending'
      }
      
      activities.unshift(newActivity)
      uni.setStorageSync('userActivities', activities)
      
      uni.showToast({
        title: '活动提交成功',
        icon: 'success'
      })
      
      // 返回上一页
      setTimeout(() => {
        uni.navigateBack()
      }, 1500)
    }
  }
}
</script>

<style>
.container {
  background-color: white;
  min-height: 100vh;
  padding: 0;
}

/* 页面标题 */
.page-header {
  padding: 40rpx 30rpx 30rpx;
  border-bottom: 1rpx solid #f0f0f0;
}

.page-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  text-align: center;
}

/* 表单容器 */
.form-container {
  padding: 30rpx;
}

.form-item {
  display: flex;
  margin-bottom: 40rpx;
  align-items: flex-start;
}

.item-number {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-right: 20rpx;
  min-width: 60rpx;
}

.item-content {
  flex: 1;
}

.item-title {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.item-input {
  border: 1rpx solid #ddd;
  border-radius: 8rpx;
  padding: 20rpx;
  font-size: 28rpx;
  width: 100%;
  background-color: #fafafa;
}

.item-textarea {
  border: 1rpx solid #ddd;
  border-radius: 8rpx;
  padding: 20rpx;
  font-size: 28rpx;
  width: 100%;
  height: 200rpx;
  background-color: #fafafa;
}

/* 分割线 */
.divider {
  height: 1rpx;
  background-color: #eee;
  margin: 40rpx 30rpx;
}

/* 提交按钮 */
.submit-section {
  padding: 0 30rpx 40rpx;
}

.submit-btn {
  background: linear-gradient(135deg, #007AFF, #0056CC);
  color: white;
  border: none;
  border-radius: 10rpx;
  padding: 25rpx;
  font-size: 28rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
  width: 40%;
  line-height:28rpx;
}

.submit-btn:active {
  background: linear-gradient(135deg, #0056CC, #004499);
}
</style>