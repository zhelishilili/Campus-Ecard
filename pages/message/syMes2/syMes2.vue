<template>
  <view class="container">


    <!-- 消息列表 -->
    <scroll-view class="message-list" scroll-y :scroll-top="scrollTop">


      <!-- 对方消息 1 -->
      <view class="message-item other-message">
        <image class="avatar" src="/static/images/icons/图片 2 Copy sjQ0MzG Copy 1@1x.png" mode="aspectFill"></image>
        <view class="message-content">
          <view class="message-bubble">在吗？</view>
        </view>
      </view>
	  <!-- 对方消息 1 -->
	  <view class="message-item other-message">
	    <image class="avatar" src="/static/images/icons/图片 2 Copy sjQ0MzG Copy 1@1x.png" mode="aspectFill"></image>
	    <view class="message-content">
	      <view class="message-bubble">我的审核结果下来啦！</view>
	    </view>
	  </view>

      <!-- 对方消息 1 -->
      <view class="message-item other-message">
        <image class="avatar" src="/static/images/icons/图片 2 Copy sjQ0MzG Copy 1@1x.png" mode="aspectFill"></image>
        <view class="message-content">
          <view class="message-bubble">猜猜我通过没有</view>
        </view>
      </view>
	  <!-- 对方消息 1 -->
	  <view class="message-item other-message">
	    <image class="avatar" src="/static/images/icons/图片 2 Copy sjQ0MzG Copy 1@1x.png" mode="aspectFill"></image>
	    <view class="message-content">
	      <view class="message-bubble">过了还是没过？</view>
	    </view>
	  </view>
	  <!-- 对方消息 1 -->
	  <view class="message-item other-message">
	    <image class="avatar" src="/static/images/icons/图片 2 Copy sjQ0MzG Copy 1@1x.png" mode="aspectFill"></image>
	    <view class="message-content">
	      <view class="message-bubble">嘿嘿!</view>
	    </view>
	  </view>
	  <!-- 对方消息 1 -->
	  <view class="message-item other-message">
	    <image class="avatar" src="/static/images/icons/图片 2 Copy sjQ0MzG Copy 1@1x.png" mode="aspectFill"></image>
	    <view class="message-content">
	      <view class="message-bubble">我的审核通过了</view>
	    </view>
	  </view>
    </scroll-view>

    <!-- 输入框 -->
    <view class="input-area">
      <input class="message-input" type="text" placeholder="请输入消息" @input="onInput" />
      <button class="send-button" @click="onSend">发送</button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      scrollTop: 0, // 滚动位置
      message: '', // 输入的消息
    };
  },
  methods: {
    onInput(event) {
      this.message = event.detail.value;
    },
    onSend() {
      if (this.message.trim()) {
        // 这里可以添加发送消息的逻辑
        console.log('发送消息：', this.message);
        // 清空输入框
        this.message = '';
        // 模拟收到新消息，滚动到底部
        this.scrollToBottom();
      }
    },
    scrollToBottom() {
      this.scrollTop = 99999;
    },
  },
};
</script>

<style>
.container {
  display: flex;
  flex-direction: column;
  height: 100vh; 
}

.chat-header {
  background-color: #007bff;
  color: white;
  padding: 15px;
  text-align: center;
  font-size: 18px;
  font-weight: bold;
}

.message-list {
  flex: 1;
  padding: 10px;
  background-color: #f7f7f7;
}

.message-item {
  display: flex;
  margin-bottom: 10px;
}

.system-message {
  justify-content: center;
}

.system-text {
  background-color: #e5e5e5;
  color: #666;
  padding: 5px 10px;
  border-radius: 10px;
  font-size: 12px;
}

.other-message {
  align-items: flex-start;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 20px;
  margin-right: 10px;
}

.message-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.message-bubble {
  background-color: white;
  color: black;
  padding: 10px;
  border-radius: 10px;
  max-width: 70%;
  word-wrap: break-word;
}

.input-area {
  display: flex;
  align-items: center;
  padding: 10px;
  background-color: white;
  border-top: 1px solid #e5e5e5;
}

.message-input {
  flex: 1;
  padding: 5px 10px;
  border: 1px solid #e5e5e5;
  border-radius: 20px;
  margin-right: 10px;
}

.send-button {
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 20px;
  padding: 0 15px;
  font-size: 14px;
}
</style>
