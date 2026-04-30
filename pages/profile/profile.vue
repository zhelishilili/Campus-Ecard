<template>
	<view class="container">

		<!-- 用户信息区域 -->
		<view class="user-info">
			<view class="user-info-img" @click="goToLoginIfNotLogin">
				<image class="avatar" :src="isLogin ? '/static/images/图片 1@1x (2).png' : '/static/images/wei.png'"
					mode="aspectFill"></image>
				<view class="name">{{ isLogin ? '王 *' : '未登录' }}</view>
			</view>
			<image src="/static/images/erweima.png" mode="aspectFill" class="erIcon" @click="handleItemClick('qrcode')">
			</image>
		</view>

		<!-- 功能列表 -->
		<view class="function-list">
			<view class="shang">
				<view class="function-item" @click="handleItemClick('mySocialCard')">
					<text>我的社保卡</text>
					<view v-if="isLogin">
						<text class="status" style="color: gainsboro;">4张&nbsp;&nbsp;</text>
						<text class="arrow">›</text>
					</view>
					<text v-else class="arrow">›</text>
				</view>
				<view class="function-item" @click="handleItemClick('socialCardBankAccount')">
					<text>社保卡银行账户</text>
					<view v-if="isLogin">
						<text class="status" style="color: orange;">待绑定&nbsp;<span
								style="color: red;"><b>●</b></span>&nbsp;&nbsp;</text>
						<text class="arrow">›</text>
					</view>
					<text v-else class="arrow">›</text>
				</view>
				<view class="function-item" @click="handleItemClick('personalPension')">
					<text>个人养老金</text>
					<text class="arrow">›</text>
				</view>
				<view class="function-item" @click="handleItemClick('bankCardManagement')">
					<text>银行卡管理</text>
					<text class="arrow">›</text>
				</view>
				<view class="function-item" @click="handleItemClick('orderManagement')">
					<text>订单管理</text>
					<text class="arrow">›</text>
				</view>
				<view class="function-item" @click="handleItemClick('exclusiveService')">
					<text>亲情服务</text>
					<text class="arrow">›</text>
				</view>
			</view>

			<view class="zhong">
				<view class="function-item" @click="handleItemClick('messageCenter')">
					<text>消息中心</text>
					<view v-if="isLogin">
						<text class="status"
							style="background-color: red; color: white; border-radius: 50%; padding: 2px 6px; display: inline-block; text-align: center;">8</text>
						&nbsp;&nbsp;<text class="arrow">›</text>
					</view>
					<text v-else class="arrow">›</text>
				</view>
				<view class="function-item" @click="handleItemClick('integralMall')">
					<text>积分商城</text>
					<text class="arrow">›</text>
				</view>
				<view class="function-item" @click="handleItemClick('helpCenter')">
					<text>帮助中心</text>
					<text class="arrow">›</text>
				</view>
			</view>

			<view class="xia">
				<view class="function-item" @click="handleItemClick('privacyPolicy')">
					<text>隐私政策</text>
					<text class="arrow">›</text>
				</view>
				<view class="function-item" @click="handleItemClick('settings')">
					<text>设置</text>
					<text class="arrow">›</text>
				</view>
			</view>

			<!-- 退出登录按钮（仅在登录状态下显示） -->
			<view class="logout-view" v-if="isLogin">
				<button class="logout-button" @click="logout">退出登录</button>
			</view>
		</view>

		<!-- 登录提示弹窗 -->
		<view v-if="showLoginModal" class="modal-mask" @click="closeModal">
			<view class="modal-container" @click.stop>
				<view class="modal-content">
					<text>请先登录后重试</text>
				</view>
				<view class="modal-footer">
					<text class="modal-btn" @click="closeModal">关闭</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				statusBarHeight: 0,
				navigationBarHeight: 0,
				isLogin: false, // 初始为未登录
				showLoginModal: false // 控制弹窗显示
			};
		},
		onLoad() {
			const systemInfo = uni.getSystemInfoSync();
			this.statusBarHeight = systemInfo.statusBarHeight;
			const menuButtonInfo = uni.getMenuButtonBoundingClientRect();
			this.navigationBarHeight = menuButtonInfo.height;

			// 检查登录状态
			this.checkLoginStatus();
		},
		methods: {
			checkLoginStatus() {
				try {
					const loginStatus = uni.getStorageSync('isLogin');
					this.isLogin = !!loginStatus;
				} catch (e) {
					console.error('获取登录状态失败:', e);
					this.isLogin = false;
				}
			},

			// 点击头像或“未登录”跳转登录
			goToLoginIfNotLogin() {
				if (!this.isLogin) {
					uni.navigateTo({
						url: '/pages/index/userLogin/userLogin'
					});
				}
			},

			// 统一处理功能项点击
			handleItemClick(type) {
				if (!this.isLogin) {
					this.showLoginModal = true; // 显示登录提示弹窗
					return;
				}

				// 已登录，执行正常跳转
				if (type === 'qrcode') {
					uni.navigateTo({
						url: '/pages/index/TQRCode/TQRCode'
					});
				} else {
					uni.navigateTo({
						url: `/pages/profile/proDetails/proDetails?type=${type}`
					});
				}
			},

			// 关闭弹窗
			closeModal() {
				this.showLoginModal = false;
			},

			// 退出登录
			logout() {
				uni.removeStorageSync('isLogin');
				this.isLogin = false;

				uni.removeStorageSync('isRegistered');

				uni.showToast({
					title: '已退出',
					icon: 'none'
				});
				// 可选择是否跳转登录页
				// uni.redirectTo({ url: '/pages/login/login' });
			}
		}
	};
</script>

<style scoped>
	.container {
		font-family: Arial, sans-serif;
		background-color: #f8f8f8;
	}

	.header {
		background-color: #007bff;
		color: #fff;
		padding: 16px;
		text-align: center;
	}

	.user-info {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 32rpx 128rpx 16rpx 64rpx;
		background-color: #fff;
		margin-bottom: 16rpx;
		border-radius: 16rpx;
	}

	.user-info-img {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.shang {
		padding: 16rpx 32rpx;
		background-color: #fff;
		margin-bottom: 16rpx;
		border-radius: 16rpx;
	}

	.zhong {
		padding: 16rpx 32rpx;
		background-color: #fff;
		margin-bottom: 16rpx;
		border-radius: 16rpx;
	}

	.xia {
		padding: 16rpx 32rpx;
		background-color: #fff;
		margin-bottom: 16rpx;
		border-radius: 16rpx;
	}

	.erIcon {
		width: 80rpx;
		height: 80rpx;
		z-index: 1;
	}

	.avatar {
		width: 64px;
		height: 64px;
		border-radius: 50%;
	}

	.name {
		margin-left: 16px;
		font-size: 18px;
		font-weight: bold;
	}

	.settings-button {
		background-color: #007bff;
		color: #fff;
		padding: 8px 16px;
		border-radius: 4px;
	}

	.function-item {
		display: flex;
		justify-content: space-between;
		padding: 12px 0;
	}

	.status {
		color: red;
	}

	.footer {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		display: flex;
		justify-content: space-around;
		background-color: #fff;
		padding: 16px 0;
		box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1);
	}

	.nav-item {
		font-size: 14px;
	}

	.nav-item.active {
		color: #007bff;
	}

	/* 新增退出按钮样式 */
	.logout-button {
		background-color: #ff4d4f;
		color: white;
		padding: 8px 8px;
		border-radius: 4px;
		font-size: 14px;
		margin: 0 16rpx;

	}
</style>