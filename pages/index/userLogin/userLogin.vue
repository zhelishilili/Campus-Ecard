<template>
  <view class="login-container">
    <!-- 顶部标题 -->
    <view class="login-header">
      <text class="login-title">社保卡校园一卡通</text>
      <text class="login-subtitle">安全登录 便捷校园生活</text>
    </view>
    
    <!-- 登录表单 -->
    <view class="login-form">
      <view class="input-group">
        <view class="input-item">
          <view class="input-icon"></view>
          <input 
            v-model="tel" 
            placeholder="请输入手机号码" 
            type="number"
            maxlength="33"
            class="input-field"
          />
        </view>
        
        <view class="input-item">
          <view class="input-icon"></view>
          <view class="code-input-wrapper">
            <input 
              v-model="code" 
              placeholder=" 请输入验证码" 
              type="number"
              maxlength="16"
              class="input-field code-input"
            />
            <button 
              @click="getCode" 
              :disabled="isCounting"
              class="code-btn"
              :class="{ counting: isCounting }"
            >
              {{ isCounting ? `${countdown}秒` : '获取验证码' }}
            </button>
          </view>
        </view>
      </view>
      
      <!-- 协议同意区域 -->
      <view class="protocol-agreement">
        <label class="protocol-checkbox" @click="toggleAgree">
          <view class="custom-checkbox" :class="{ checked: agreeProtocol }">
            <text v-if="agreeProtocol" class="checkmark">✓</text>
          </view>
          <text class="checkbox-text">
            我已阅读并同意
            <text class="protocol-link" @click.stop="showProtocol">《用户协议》</text>
            和
            <text class="protocol-link" @click.stop="showProtocol">《隐私政策》</text>
          </text>
        </label>
      </view>

	    <button @click="login" :class="['login-btn', { disabled: !agreeProtocol }]">
	      {{ agreeProtocol ? '立即登录' : '请先同意协议' }}
	    </button>
      
      <view class="login-tips">
        <text>首次登录用户将自动为您注册</text>
      </view>
    </view>
    
    <!-- 用户协议弹窗 -->
    <view v-if="showProtocolModal" class="protocol-modal">
      <view class="modal-mask" @click="closeProtocol"></view>
      <view class="modal-content">
        <view class="modal-header">
          <text class="modal-title">用户协议与隐私政策</text>
          <text class="close-btn" @click="closeProtocol">×</text>
        </view>
        
        <scroll-view class="protocol-content" scroll-y>
          <view class="protocol-text">
            <text class="section-title">社保卡校园一卡通用户协议</text>
            
            <text class="paragraph">
              欢迎使用社保卡校园一卡通微信小程序！请您仔细阅读以下协议内容：
            </text>
            
            <text class="subsection">一、服务说明</text>
            <text class="paragraph">
              1. 本小程序为在校师生提供社保卡绑定、校园消费、门禁管理、课程查询等一站式服务。
            </text>
            <text class="paragraph">
              2. 您需要绑定本人有效的社保卡信息方可使用相关功能。
            </text>
            
            <text class="subsection">二、信息收集与使用</text>
            <text class="paragraph">
              1. 我们将收集您的姓名、学号、社保卡号等必要信息用于身份验证。
            </text>
            <text class="paragraph">
              2. 您的消费记录、考勤数据等将用于校园管理服务。
            </text>
            <text class="paragraph">
              3. 我们承诺严格保护您的个人信息安全，仅用于本小程序服务目的。
            </text>
            
            <text class="subsection">三、用户义务</text>
            <text class="paragraph">
              1. 请确保提供的个人信息真实、准确、完整。
            </text>
            <text class="paragraph">
              2. 不得将账号借给他人使用，如发现异常请及时联系管理员。
            </text>
            <text class="paragraph">
              3. 遵守校园网络使用规定，不得进行违法违规操作。
            </text>
            
            <text class="subsection">四、隐私政策</text>
            <text class="paragraph">
              1. 您的社保卡信息将加密存储，仅用于身份核验。
            </text>
            <text class="paragraph">
              2. 未经您同意，我们不会向第三方提供您的个人信息。
            </text>
            <text class="paragraph">
              3. 根据相关法律法规，我们会在必要时配合监管部门的数据查询。
            </text>
            
            <text class="subsection">五、服务变更与终止</text>
            <text class="paragraph">
              1. 我们保留随时修改或终止服务的权利。
            </text>
            <text class="paragraph">
              2. 如用户违反协议规定，我们有权暂停或终止服务。
            </text>
            
            <text class="paragraph" style="color: #666; font-size: 24rpx; margin-top: 30rpx;">
              最后更新日期：2024年1月
            </text>
          </view>
        </scroll-view>
        
        <view class="modal-footer">
          <button @click="closeProtocol" class="confirm-btn">
            关闭
          </button>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      tel: '',
      code: '',
      isCounting: false,
      countdown: 60,
      showProtocolModal: false,
      agreeProtocol: false
    };
  },
  methods: {
    getCode() {
      if (!this.tel) {
        uni.showToast({ title: '请输入手机号', icon: 'none' });
        return;
      }
      
      if (!/^1[3-9]\d{9}$/.test(this.tel)) {
        uni.showToast({ title: '请输入正确的手机号', icon: 'none' });
        return;
      }
      
      this.isCounting = true;
      this.startCountdown();
      
      uni.showToast({ title: '验证码已发送', icon: 'success' });
      
      setTimeout(() => {
        this.code = '888888';
        uni.showToast({ title: '验证码已送达', icon: 'none', duration: 2000 });
      }, 10000);
    },
    
    startCountdown() {
      this.countdown = 60;
      const timer = setInterval(() => {
        this.countdown--;
        if (this.countdown <= 0) {
          this.isCounting = false;
          clearInterval(timer);
        }
      }, 1000);
    },
    
login() {
  if (!this.agreeProtocol) {
    uni.showToast({ title: '请先同意用户协议', icon: 'none' });
    return;
  }
  
  if (!this.tel) {
    uni.showToast({ title: '请输入手机号', icon: 'none' });
    return;
  }
  
  if (!this.code) {
    uni.showToast({ title: '请输入验证码', icon: 'none' });
    return;
  }
  
  if (this.code === '888888') {
    uni.setStorageSync('isLogin', true);
    uni.setStorageSync('userTel', this.tel);
    uni.setStorageSync('token', 'fake-token');
    uni.setStorageSync('hasAgreedProtocol', true);
    
    uni.showToast({ 
      title: '登录成功', 
      icon: 'success',
      duration: 500
    });
    
    setTimeout(() => {
      uni.reLaunch({
        url: '/pages/index/index'
      });
    }, 50);
  } else {
    // 验证码错误时正常显示提示，不自动关闭
    uni.showToast({ 
      title: '验证码错误', 
      icon: 'error',
      duration: 2000  // 保持正常显示时间
    });
  }
},
    
    toggleAgree() {
      this.agreeProtocol = !this.agreeProtocol;
    },
    
    showProtocol() {
      this.showProtocolModal = true;
    },
    
    closeProtocol() {
      this.showProtocolModal = false;
    }
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #1a5fdf 0%, #2d8cf0 50%, #4ec0ff 100%);
  padding: 40rpx 30rpx;
  display: flex;
  flex-direction: column;
}

/* 顶部标题区域 */
.login-header {
  text-align: center;
  margin-bottom: 60rpx;
  margin-top: 40rpx;
}

.logo {
  margin-bottom: 30rpx;
}

.logo-image {
  width: 120rpx;
  height: 120rpx;
  border-radius: 20rpx;
}

.login-title {
  display: block;
  font-size: 48rpx;
  font-weight: bold;
  color: white;
  margin-bottom: 20rpx;
  text-shadow: 0 2rpx 4rpx rgba(0,0,0,0.1);
}

.login-subtitle {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.9);
}

/* 登录表单 */
.login-form {
  background: white;
  border-radius: 30rpx;
  padding: 60rpx 50rpx;
  box-shadow: 0 20rpx 60rpx rgba(26, 95, 223, 0.2);
  margin-bottom: 40rpx;
}

.input-group {
  margin-bottom: 50rpx;
}

.input-item {
  margin-bottom: 40rpx;
  position: relative;
}

.input-icon {
  position: absolute;
  left: 30rpx;
  top: 50%;
  transform: translateY(-50%);
  font-size: 36rpx;
  z-index: 2;
}

.input-field {
  width: 100%;
  height: 100rpx;
  border: 2rpx solid #e8f0fe;
  border-radius: 20rpx;
  padding: 0 80rpx;
  font-size: 30rpx;
  background: #f8faff;
  transition: all 0.3s;
  box-sizing: border-box;
}

.input-field:focus {
  border-color: #1a5fdf;
  background: white;
  box-shadow: 0 0 0 4rpx rgba(26, 95, 223, 0.1);
}

/* 验证码输入区域 */
.code-input-wrapper {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.code-input {
  flex: 1;
}

.code-btn {
  width: 200rpx;
  height: 100rpx;
  background: linear-gradient(135deg, #1a5fdf 0%, #2d8cf0 100%);
  color: white;
  border: none;
  border-radius: 20rpx;
  font-size: 28rpx;
  font-weight: 500;
  transition: all 0.3s;
}

.code-btn:disabled.counting {
  background: #a0c4ff;
  color: rgba(255, 255, 255, 0.8);
}

.code-btn:active:not(:disabled) {
  transform: scale(0.95);
}

/* 协议同意区域 */
.protocol-agreement {
  margin: 40rpx 0 50rpx 0;
  padding: 0 10rpx;
}

.protocol-checkbox {
  display: flex;
  align-items: center;
  font-size: 26rpx;
  cursor: pointer;
}

.custom-checkbox {
  width: 36rpx;
  height: 36rpx;
  border: 2rpx solid #ccc;
  border-radius: 8rpx;
  margin-right: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  background: white;
}

.custom-checkbox.checked {
  background: #1a5fdf;
  border-color: #1a5fdf;
}

.checkmark {
  color: white;
  font-size: 26rpx;
  font-weight: bold;
}

.checkbox-text {
  color: #666;
  line-height: 1.5;
}

.protocol-link {
  color: #1a5fdf;
  text-decoration: underline;
}

/* 登录按钮 */
.login-btn {
  width: 100%;
  height: 100rpx;
  background: linear-gradient(135deg, #1a5fdf 0%, #2d8cf0 100%);
  color: white;
  border: none;
  border-radius: 50rpx;
  font-size: 34rpx;
  font-weight: bold;
  transition: all 0.3s;
  box-shadow: 0 10rpx 30rpx rgba(26, 95, 223, 0.3);
}

.login-btn.disabled {
  background: #cccccc;
  color: #999999;
  box-shadow: none;
}

.login-btn:active:not(.disabled) {
  transform: translateY(2rpx);
  box-shadow: 0 5rpx 15rpx rgba(26, 95, 223, 0.3);
}

/* 提示信息 */
.login-tips {
  text-align: left;
  margin-left: 20rpx;
  margin-top: 40rpx;
}

.login-tips text {
  font-size: 24rpx;
  color: #999;
}

/* 底部装饰 */
.login-footer {
  text-align: center;
  margin-top: auto;
  padding: 30rpx 0;
}

.login-footer text {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.7);
}

/* 协议弹窗样式 */
.protocol-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 9999;
}

.modal-mask {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
}

.modal-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 85%;
  height: 80vh;
  max-height: 900rpx;
  background: white;
  border-radius: 30rpx;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.3);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 40rpx;
  border-bottom: 2rpx solid #f0f0f0;
  flex-shrink: 0;
  background: linear-gradient(135deg, #1a5fdf 0%, #2d8cf0 100%);
}

.modal-title {
  font-size: 34rpx;
  font-weight: bold;
  color: white;
}

.close-btn {
  font-size: 50rpx;
  color: white;
  width: 70rpx;
  height: 70rpx;
  text-align: center;
  line-height: 70rpx;
}

.protocol-content {
  flex: 1;
  height: 100%;
}

.protocol-text {
  padding: 40rpx;
  font-size: 28rpx;
  line-height: 1.8;
  color: #333;
}

.section-title {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  text-align: center;
  margin-bottom: 40rpx;
  color: #1a5fdf;
}

.subsection {
  display: block;
  font-size: 30rpx;
  font-weight: bold;
  margin: 35rpx 0 20rpx 0;
  color: #1a5fdf;
}

.paragraph {
  display: block;
  margin-bottom: 20rpx;
  text-align: justify;
}

.modal-footer {
  padding: 30rpx 40rpx;
  border-top: 2rpx solid #f0f0f0;
  flex-shrink: 0;
}

.confirm-btn {
  width: 100%;
  height: 90rpx;
  background: linear-gradient(135deg, #1a5fdf 0%, #2d8cf0 100%);
  color: white;
  border: none;
  border-radius: 45rpx;
  font-size: 32rpx;
  font-weight: bold;
}

/* 确保滚动区域正常工作 */
scroll-view {
  height: 100%;
}
</style>