
<template>
	<!-- <link rel="stylesheet" href="https://at.alicdn.com/t/font_xxxxx.css"> -->
	<view class="ssca">
		<view class="social-security-card">
			<!-- 顶部标题 -->
			<view class="card-header">
				<image src="/static/images/logo.png" class="header-icon"></image>
				<text class="title">电子社保卡</text>
			</view>
			<!-- 用户信息区域 -->
			<view class="info-section">
				<view class="info-row">
					<text class="label">姓名</text>
					<text class="value">**</text>
				</view>

				<view class="info-row">
					<text class="label">社会保障号码</text>
					<text class="value">*************************</text>
				</view>
			</view>
		</view>
		<!-- 条形码和二维码区域 -->
		<view class="code-section">
			<!-- 条形码图片 -->
			<view class="barcode-container">
				<image src="/static/images/tiao.png" class="barcode-image" mode="widthFix"
					:style="{ opacity: barcodeOpacity }" @tap="refreshCode"></image>
				<text class="barcode-number" @tap="toggleCardNumber">
					{{ showFullNumber ? '920012345678901234' : '9200 ***** 查看数字' }}
				</text>

				<!-- 二维码图片 -->
				<image src="/static/images/er.png" class="qrcode-image" mode="widthFix"
					:style="{ opacity: qrcodeOpacity }" @tap="refreshCode"></image>
				<view class="refresh-timer" @tap="refreshCode">
					<text class="iconfont icon-refresh" style="color: gainsboro; margin-right: 5rpx;"></text>
					{{ countdown }} 秒后
					<text style="color: #1a5fdf; font-weight: bold;">刷新</text>
				</view>
				<!-- 底部参保地信息 -->
				<view class="card-footer">
					<text class="location-label">参保地</text>
					<text class="location-value">{{ insuranceLocation }}</text>
				</view>
			</view>
			
		</view>

	</view>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// 数据定义
const showFullNumber = ref(false)
const countdown = ref(60)
const barcodeOpacity = ref(1)
const qrcodeOpacity = ref(1)
const insuranceLocation = ref("保定市")
let timer = null

// 切换社保卡号码显示（点击查看数字时调用）
const toggleCardNumber = () => {
	showFullNumber.value = !showFullNumber.value
}

// 刷新代码（点击二维码或条形码时调用）
const refreshCode = () => {
	// 重置倒计时
	countdown.value = 60

	// 清除之前的定时器
	if (timer) {
		clearInterval(timer)
	}

	// 图片透明度动画
	barcodeOpacity.value = 0
	qrcodeOpacity.value = 0

	// 0.5秒后恢复透明度
	setTimeout(() => {
		barcodeOpacity.value = 1
		qrcodeOpacity.value = 1
	}, 500)

	// 重新开始倒计时
	timer = setInterval(() => {
		countdown.value--
		if (countdown.value <= 0) {
			clearInterval(timer)
			refreshCode() // 倒计时结束自动刷新
		}
	}, 1000)
}

onMounted(() => {
	// 组件加载时启动倒计时
	refreshCode()
})

onUnmounted(() => {
	// 组件销毁前清除定时器
	if (timer) {
		clearInterval(timer)
	}
})


</script>

<style scoped>
.social-security-card {
	background: #1a5fdf;
	margin: 0rpx;
	padding: 20rpx;
	color: white;
	position: relative;
}

.social-security-card::after {
	content: "";
	position: absolute;
	bottom: -162rpx;
	left: 49%;
	transform: translateX(-50%);
	width: 120%;
	height: 340rpx;
	background: #1a5fdf;
	border-radius: 50%;
	margin: 0;
	z-index: -1;
}

/* 顶部标题 */
.card-header {
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 15rpx 0;
}

.header-icon {
	width: 35rpx;
	height: 35rpx;
	margin-right: 10rpx;
}

.title {
	font-size: 28rpx;
	font-weight: bold;
}

/* 条形码和二维码区域 */
.code-section {
	display: flex;
	justify-content: space-between;
	margin: 20rpx;
	width: 100%;
}

.barcode-container {
	width: 100%;
	background: white;
	border-radius: 12rpx;
	padding: 20rpx;
	margin: 0 40rpx 0 0;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
	display: flex;
	flex-direction: column;
	align-items: center;
}

.barcode-image {
	width: 80%;
	height: auto;
	margin-top: 30rpx;
}

.barcode-number {
	font-size: 24rpx;
	color: #333;
	margin-top: 10rpx;
	margin-bottom: 10rpx;
}

.qrcode-image {
	width: 50%;
	height: auto;
}

.refresh-timer {
	font-size: 24rpx;
	color: #666;
	display: flex;
	align-items: center;
}

/* 用户信息区域 */
.info-section {
	margin: 20rpx 0;
}

.info-row {
	display: flex;
	justify-content: flex-first;
	gap: 20rpx;
	margin-left: 20rpx;
	margin-bottom: 15rpx;
}

.label {
	font-size: 28rpx;
	color: rgba(255, 255, 255, 0.9);
}

.value {
	font-size: 28rpx;
	font-weight: 500;
	color: white;
}

/* 底部参保地信息 */
.card-footer {
	display: flex;
	width: 100%;
	justify-content: space-between;
	margin-top: 60rpx;
	padding-top: 20rpx;
	border-top: 1rpx solid gainsboro;
}

.location-label {
	margin: 20rpx 0;
	font-size: 28rpx;
	color: black;
}

.location-value {
	margin: 20rpx 0;
	font-size: 28rpx;
	font-weight: 500;
	color: black;
}
</style>