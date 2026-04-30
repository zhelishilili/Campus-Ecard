<template>
	<view class="app">
		<!-- 顶部信息区域 -->
		<view class="header">
			<!-- 标题和用户信息区域 -->
			<!-- 未登录 -->
			<view v-if="!isLogin" class="login-prompt" @click="goToLogin">
				<view class="prompt-image">
					<image src="/static/images/SSCard.png" mode="aspectFit"></image>
				</view>
			</view>

			<!-- 登录后 -->
			<view v-else class="user-info">
				<view class="image-container">
					<image src="/static/images/LoginLast.png" mode="aspectFit"></image>
				</view>
			</view>

			<!-- 二维码功能按钮区 -->
			<view class="qr-buttons">
				<view class="codeButton" @click="handleFunction('scanCode')">
					<view class="codeImage">
						<image src="/static/images/scanCode.png" mode=""></image>
					</view>
					<view class="codeText">
						扫一扫
					</view>
				</view>
				<view class="TQRButton" @click="handleFunction('goToQRCode')">
					<view class="TQRImage">
						<image src="/static/images/TQRCode.png" mode=""></image>
					</view>
					<view class="codeText">
						二维码
					</view>
				</view>
			</view>
		</view>

		<!-- 核心功能菜单 -->
		<view class="menu">
			<!-- 第一行：报名、签到 -->
			<view class="menu-row">
				<view class="menu-item" @click="handleFunction('register')">
					<image src="/static/images/enroll.png" mode="aspectFit" class="menu-icon"></image>
					<text class="menu-text">报名</text>
				</view>
				<view class="menu-item" @click="handleFunction('checkin')">
					<image src="/static/images/sign-in.png" mode="aspectFit" class="menu-icon"></image>
					<text class="menu-text">签到</text>
				</view>
			</view>

			<!-- 第二行：课表、用餐 -->
			<view class="menu-row">
				<view class="menu-item" @click="handleFunction('schedule')">
					<image src="/static/images/classTable.png" mode="aspectFit" class="menu-icon"></image>
					<text class="menu-text">课表</text>
				</view>
				<view class="menu-item" @click="handleFunction('dining')">
					<image src="/static/images/dining.png" mode="aspectFit" class="menu-icon"></image>
					<text class="menu-text">用餐</text>
				</view>
			</view>
		</view>

		<!-- 轮播图 -->
		<view class="carousel" @click="handleFunction('carousel')">
			<swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="500" :circular="true"
				@change="onSwiperChange">
				<swiper-item v-for="(item, index) in swiperList" :key="index">
					<image :src="item.src" mode="aspectFill" class="swiper-image"></image>
				</swiper-item>
			</swiper>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				statusBarHeight: 0,
				isLogin: false, // 初始为未登录状态
				swiperList: [{
						src: '/static/images/swiper1.png'
					},
					{
						src: '/static/images/swiper1.png'
					}
				]
			};
		},
		onLoad() {
			// 获取状态栏高度
			const systemInfo = uni.getSystemInfoSync();
			this.statusBarHeight = systemInfo.statusBarHeight;
			// 检查本地存储的登录状态
			this.checkLoginStatus();
		},
		onShow() {
			// 页面显示时检查登录状态（从登录页面返回时）
			this.checkLoginStatus();
		},
		methods: {
			// 检查登录状态
			checkLoginStatus() {
				try {
					const loginStatus = uni.getStorageSync('isLogin');
					if (loginStatus) {
						this.isLogin = true;
					} else {
						this.isLogin = false;
					}
				} catch (e) {
					console.error('获取登录状态失败:', e);
					this.isLogin = false;
				}
			},

			// 统一处理功能点击
			handleFunction(type) {
				if (!this.isLogin) {
					this.goToLogin();
					return;
				}

				switch (type) {
					case 'scanCode':
						this.scanCode();
						break;
					case 'goToQRCode':
						this.goToQRCode();
						break;
					case 'register':
						this.goToPage('register');
						break;
					case 'checkin':
						this.goToPage('checkin');
						break;
					case 'schedule':
						this.goToPage('schedule');
						break;
					case 'dining':
						this.goToPage('dining');
						break;
					case 'carousel':
						// 轮播图点击处理（可以添加具体逻辑）
						console.log('点击了轮播图');
						break;
					default:
						break;
				}
			},

			scanCode() {
				uni.scanCode({
					success(res) {
						console.log('Scan result:', res);
					},
				});
			},

			goToQRCode() {
				uni.navigateTo({
					url: '/pages/index/TQRCode/TQRCode',
				});
			},

			goToLogin() {
				uni.navigateTo({
					url: '/pages/index/userLogin/userLogin',
				});
			},

			goToPage(page) {
				let url = '';
				switch (page) {
					case 'register':
						url = '/pages/service/enroll/enroll';
						break;
					case 'checkin':
						url = '/pages/service/sign-in/sign-in';
						break;
					case 'schedule':
						url = '/pages/service/timetable/timetable';
						break;
					case 'dining':
						url = '/pages/service/dining/dining';
						break;
					default:
						url = '';
						break;
				}
				if (url) {
					uni.navigateTo({
						url: url,
					});
				}
			},

			onSwiperChange(e) {
				const current = e.detail.current;
				console.log(`当前轮播图索引: ${current}`);
			}
		},
	};
</script>

<style>
	.app {
		font-family: Arial, sans-serif;
	}

	.header {
		background-color: #007bff;
		color: #fff;
		padding: 0;
	}

	.content {
		padding: 16px;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.title-container {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
	}

	.title {
		font-size: 18px;
		font-weight: bold;
	}

	.login-prompt {
		width: 100%;
	}

	.prompt-image {
		width: 100%;
		height: auto;
		border-radius: 10rpx;
	}

	.prompt-image image {
		width: 100%;
		object-fit: cover;
	}

	.subtitle {
		font-size: 14px;
		margin-top: 4px;
	}

	.user-info {
		display: flex;
		align-items: center;
	}

	.avatar {
		width: 64px;
		height: 64px;
		border-radius: 50%;
	}

	.info {
		margin-left: 16px;
	}

	/* 登录后 */
	.user-info {
		width: 100%;
	}

	.image-container {
		width: 100%;
		height: auto;
		border-radius: 10rpx;
	}

	.image-container image {
		width: 100%;
		object-fit: cover;
	}

	/* 二维码区 */
	.qr-buttons {
		display: flex;
		justify-content: space-around;
	}

	.codeButton,
	.TQRButton {
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 80px;
		height: 80px;
		margin-bottom: 20rpx;
	}

	.codeImage,
	.TQRImage {
		width: 60px;
		height: 60px;
		margin-bottom: 5px;
	}

	.codeImage image,
	.TQRImage image {
		width: 100%;
		height: 100%;
	}

	.codeText {
		font-size: 14px;
		color: #fff;
	}

	/* 核心功能区 */
	.menu {
		margin-left: 128rpx;
/* 		padding: 16px 0; */
		/* margin: 0 64rpx; */
		/* width: 100vh; */
	}

	.menu-row {
		display: flex;
		justify-content: space-around;
		margin-bottom: 20px;
	}

	.menu-item {
		display: flex;
		align-items: center;
		width: 140px;
		height: 50px;
		background-color: transparent;
		border-radius: 8px;
		padding: 8px;
	}

	.menu-icon {
		width: 32px;
		height: 32px;
		margin-right: 10px;
	}

	.menu-text {
		font-size: 16px;
		color: #333;
		font-weight: 500;
	}

	/* 轮播图 */
	.carousel {
		width: 100%;
		overflow: hidden;
	}

	swiper {
		width: 100%;
		height: 200px;
	}

	.swiper-image {
		width: 100%;
		height: 100%;
	}
</style>