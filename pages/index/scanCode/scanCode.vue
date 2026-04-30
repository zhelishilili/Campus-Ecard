<template>
  <view class="scan-container">
    <!-- 顶部导航栏 -->
    <view class="scan-header">
      <view class="header-left" @click="goBack">
        <text class="back-icon">‹</text>
        <text class="back-text">返回</text>
      </view>
      <text class="header-title">扫一扫</text>
      <view class="header-right">
        <text class="album-text" @click="chooseImage">相册</text>
      </view>
    </view>
    
    <!-- 扫描区域 -->
    <view class="scan-area">
      <!-- 扫描框 -->
      <view class="scan-frame">
        <view class="frame-corner top-left"></view>
        <view class="frame-corner top-right"></view>
        <view class="frame-corner bottom-left"></view>
        <view class="frame-corner bottom-right"></view>
        
        <!-- 扫描线动画 -->
        <view class="scan-line" :style="{ top: scanLineTop + 'px' }"></view>
      </view>
      
      <!-- 提示文字 -->
      <view class="scan-tips">
        <text class="tips-text">将社保卡二维码放入框内，即可自动扫描</text>
      </view>
    </view>
    
    <!-- 底部操作区 -->
    <view class="scan-footer">
      <view class="footer-buttons">
        <view class="footer-btn" @click="toggleFlash">
          <view class="btn-icon" :class="{ active: isFlashOn }">
            {{ isFlashOn ? '💡' : '🔦' }}
          </view>
          <text class="btn-text">{{ isFlashOn ? '关闭闪光灯' : '打开闪光灯' }}</text>
        </view>
        
        <view class="footer-btn" @click="restartScan">
          <view class="btn-icon">🔄</view>
          <text class="btn-text">重新扫描</text>
        </view>
      </view>
    </view>
    
    <!-- 扫描结果弹窗 -->
    <view v-if="showResultModal" class="result-modal">
      <view class="modal-mask" @click="closeResultModal"></view>
      <view class="modal-content">
        <view class="modal-header">
          <text class="modal-title">扫描结果</text>
          <text class="close-btn" @click="closeResultModal">×</text>
        </view>
        
        <view class="modal-body">
          <view class="result-content">
            <text class="result-type" v-if="scanResult.type">类型：{{ scanResult.type }}</text>
            <text class="result-data">{{ scanResult.data }}</text>
            <text class="result-time">扫描时间：{{ scanResult.time }}</text>
          </view>
        </view>
        
        <view class="modal-footer">
          <button class="modal-btn secondary" @click="closeResultModal">取消</button>
          <button class="modal-btn primary" @click="confirmScanResult">确认</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      isFlashOn: false,
      scanLineTop: 0,
      scanAnimation: null,
      showResultModal: false,
      scanResult: {
        data: '',
        type: '',
        time: ''
      },
      cameraContext: null
    };
  },
  
  onLoad() {
    this.startScan();
  },
  
  onUnload() {
    this.stopScanAnimation();
    if (this.cameraContext) {
      this.cameraContext.stopRecord();
    }
  },
  
  methods: {
    // 开始扫描
    startScan() {
      this.checkCameraPermission();
      this.startScanAnimation();
    },
    
    // 检查相机权限
    checkCameraPermission() {
      uni.authorize({
        scope: 'scope.camera',
        success: () => {
          this.initCamera();
        },
        fail: () => {
          this.showPermissionModal();
        }
      });
    },
    
    // 显示权限请求弹窗
    showPermissionModal() {
      uni.showModal({
        title: '需要相机权限',
        content: '扫一扫功能需要访问您的相机，请允许相机权限',
        confirmText: '去设置',
        cancelText: '取消',
        success: (res) => {
          if (res.confirm) {
            uni.openSetting({
              success: (settingRes) => {
                if (settingRes.authSetting['scope.camera']) {
                  this.initCamera();
                }
              }
            });
          } else {
            this.goBack();
          }
        }
      });
    },
    
    // 初始化相机
    initCamera() {
      // 在实际项目中，这里可以初始化相机组件
      console.log('相机初始化完成');
    },
    
    // 开始扫描线动画
    startScanAnimation() {
      this.stopScanAnimation();
      
      this.scanAnimation = setInterval(() => {
        this.scanLineTop += 2;
        if (this.scanLineTop > 300) {
          this.scanLineTop = 0;
        }
      }, 20);
    },
    
    // 停止扫描动画
    stopScanAnimation() {
      if (this.scanAnimation) {
        clearInterval(this.scanAnimation);
        this.scanAnimation = null;
      }
    },
    
    // 执行扫码
    performScan() {
      uni.scanCode({
        onlyFromCamera: true,
        scanType: ['qrCode', 'barCode', 'datamatrix', 'pdf417'],
        success: (res) => {
          console.log('扫码结果:', res);
          this.handleScanResult(res.result);
        },
        fail: (err) => {
          console.error('扫码失败:', err);
          this.handleScanError(err);
        }
      });
    },
    
    // 处理扫描结果
    handleScanResult(result) {
      this.scanResult = {
        data: result,
        type: this.getResultType(result),
        time: new Date().toLocaleString()
      };
      
      // 判断是否为社保卡
      if (this.isSocialSecurityCard(result)) {
        this.saveCardInfo(result);
        this.navigateToQRCode();
      } else {
        this.showResultModal = true;
      }
    },
    
    // 处理扫描错误
    handleScanError(err) {
      let errorMsg = '扫描失败，请重试';
      
      if (err.errMsg.includes('cancel')) {
        errorMsg = '扫描已取消';
      } else if (err.errMsg.includes('auth')) {
        errorMsg = '相机权限被拒绝';
      }
      
      uni.showToast({
        title: errorMsg,
        icon: 'none',
        duration: 2000
      });
    },
    
    // 判断是否为社保卡
    isSocialSecurityCard(result) {
      const cardPatterns = [
        /SOCIAL_SECURITY/i,
        /社保卡/i,
        /SS\d+/i,
        /^\d{18,20}$/,
        /CARD_NO/i,
        /社会保障卡/i,
        /医保卡/i,
        /健康卡/i
      ];
      
      return cardPatterns.some(pattern => pattern.test(result));
    },
    
    // 获取结果类型
    getResultType(result) {
      if (this.isSocialSecurityCard(result)) return '社保卡';
      if (result.startsWith('http')) return '网页链接';
      if (result.startsWith('WIFI:')) return 'WiFi连接';
      if (/^\d{13,18}$/.test(result)) return '商品条码';
      return '文本';
    },
    
    // 保存社保卡信息
    saveCardInfo(cardData) {
      try {
        const cardInfo = this.parseCardData(cardData);
        uni.setStorageSync('currentCardInfo', cardInfo);
        uni.setStorageSync('lastScanTime', new Date().getTime());
      } catch (error) {
        console.error('保存社保卡信息失败:', error);
      }
    },
    
    // 解析社保卡数据
    parseCardData(data) {
      const parts = data.split('|');
      return {
        rawData: data,
        type: '社保卡',
        name: parts[1] || '未知',
        cardNumber: parts[2] || '',
        expiryDate: parts[3] || '',
        scanTime: new Date().toLocaleString()
      };
    },
    
    // 跳转到二维码界面
    navigateToQRCode() {
      uni.showToast({
        title: '社保卡识别成功',
        icon: 'success',
        duration: 1000,
        success: () => {
          setTimeout(() => {
            uni.navigateTo({
              url: '/pages/index/TQRCode/TQRCode'
            });
          }, 800);
        }
      });
    },
    
    // 确认扫描结果
    confirmScanResult() {
      this.closeResultModal();
      // 可以在这里添加其他类型二维码的处理逻辑
      uni.showToast({
        title: '二维码已处理',
        icon: 'success'
      });
    },
    
    // 从相册选择图片
    chooseImage() {
      uni.chooseImage({
        count: 1,
        sizeType: ['original'],
        sourceType: ['album'],
        success: (res) => {
          // 这里可以添加识别图片中二维码的逻辑
          uni.showToast({
            title: '已选择图片',
            icon: 'success'
          });
        }
      });
    },
    
    // 切换闪光灯
    toggleFlash() {
      this.isFlashOn = !this.isFlashOn;
      uni.showToast({
        title: this.isFlashOn ? '闪光灯已开启' : '闪光灯已关闭',
        icon: 'none'
      });
    },
    
    // 重新扫描
    restartScan() {
      this.performScan();
    },
    
    // 关闭结果弹窗
    closeResultModal() {
      this.showResultModal = false;
      // 延迟后重新开始扫描
      setTimeout(() => {
        this.startScanAnimation();
      }, 500);
    },
    
    // 返回上一页
    goBack() {
      uni.navigateBack();
    }
  }
};
</script>

<style scoped>
.scan-container {
  height: 100vh;
  background: #000;
  display: flex;
  flex-direction: column;
}

/* 顶部导航栏 */
.scan-header {
  height: 120rpx;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30rpx;
  color: white;
  position: relative;
  z-index: 10;
}

.header-left, .header-right {
  display: flex;
  align-items: center;
}

.back-icon {
  font-size: 50rpx;
  margin-right: 10rpx;
}

.back-text, .album-text {
  font-size: 32rpx;
}

.header-title {
  font-size: 36rpx;
  font-weight: bold;
}

/* 扫描区域 */
.scan-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
}

.scan-frame {
  width: 500rpx;
  height: 500rpx;
  border: 2rpx solid rgba(255, 255, 255, 0.3);
  position: relative;
  margin-bottom: 60rpx;
}

.frame-corner {
  position: absolute;
  width: 60rpx;
  height: 60rpx;
  border-color: #1a5fdf;
  border-width: 4rpx;
}

.top-left {
  top: -2rpx;
  left: -2rpx;
  border-top-style: solid;
  border-left-style: solid;
  border-right: none;
  border-bottom: none;
}

.top-right {
  top: -2rpx;
  right: -2rpx;
  border-top-style: solid;
  border-right-style: solid;
  border-left: none;
  border-bottom: none;
}

.bottom-left {
  bottom: -2rpx;
  left: -2rpx;
  border-bottom-style: solid;
  border-left-style: solid;
  border-top: none;
  border-right: none;
}

.bottom-right {
  bottom: -2rpx;
  right: -2rpx;
  border-bottom-style: solid;
  border-right-style: solid;
  border-top: none;
  border-left: none;
}

.scan-line {
  position: absolute;
  left: 0;
  width: 100%;
  height: 4rpx;
  background: linear-gradient(90deg, transparent, #1a5fdf, transparent);
  animation: scanLine 2s linear infinite;
}

@keyframes scanLine {
  0% { top: 0; }
  100% { top: 100%; }
}

.scan-tips {
  text-align: center;
}

.tips-text {
  color: rgba(255, 255, 255, 0.8);
  font-size: 28rpx;
}

/* 底部操作区 */
.scan-footer {
  height: 200rpx;
  background: rgba(0, 0, 0, 0.8);
  padding: 30rpx;
}

.footer-buttons {
  display: flex;
  justify-content: space-around;
}

.footer-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.btn-icon {
  font-size: 60rpx;
  margin-bottom: 15rpx;
  transition: transform 0.3s;
}

.btn-icon.active {
  color: #1a5fdf;
}

.footer-btn:active .btn-icon {
  transform: scale(0.9);
}

.btn-text {
  color: white;
  font-size: 24rpx;
}

/* 结果弹窗 */
.result-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1000;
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
  width: 80%;
  background: white;
  border-radius: 20rpx;
  overflow: hidden;
}

.modal-header {
  padding: 40rpx;
  border-bottom: 2rpx solid #f0f0f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.close-btn {
  font-size: 40rpx;
  color: #999;
}

.modal-body {
  padding: 40rpx;
}

.result-content {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.result-type {
  font-size: 28rpx;
  color: #666;
}

.result-data {
  font-size: 30rpx;
  color: #333;
  word-break: break-all;
}

.result-time {
  font-size: 24rpx;
  color: #999;
}

.modal-footer {
  padding: 30rpx;
  display: flex;
  gap: 20rpx;
}

.modal-btn {
  flex: 1;
  height: 80rpx;
  border: none;
  border-radius: 40rpx;
  font-size: 28rpx;
}

.modal-btn.secondary {
  background: #f0f0f0;
  color: #666;
}

.modal-btn.primary {
  background: #1a5fdf;
  color: white;
}
</style>