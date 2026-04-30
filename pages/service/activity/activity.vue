<template>
	<view class="container">
		<!-- 活动列表 -->
		<view class="activity-list">
			<!-- 活动1：人工智能交流大会 -->
			<view class="activity-item" @click="navigateToDetail('activity1')">
				<view class="activity-left">
					<image class="activity-image" src="/static/images/icons/图片 3 1pKQ6Jg@1x.png" mode="aspectFill">
					</image>
				</view>
				<view class="activity-middle">
					<text class="activity-name">人工智能交流大会</text>
					<text class="activity-desc">AI技术前沿交流</text>
				</view>
				<view class="activity-right">
					<text class="arrow">›</text>
				</view>
			</view>

			<!-- 活动2：一卡通创新大赛 -->
			<view class="activity-item" @click="navigateToDetail('activity2')">
				<view class="activity-left">
					<image class="activity-image" src="/static/images/icons/图片 2 U0lnCAl@1x.png" mode="aspectFill">
					</image>
				</view>
				<view class="activity-middle">
					<text class="activity-name">一卡通创新大赛</text>
					<text class="activity-desc">创新应用竞赛</text>
				</view>
				<view class="activity-right">
					<text class="arrow">›</text>
				</view>
			</view>

			<!-- 活动3：歌唱比赛 -->
			<view class="activity-item" @click="navigateToDetail('activity3')">
				<view class="activity-left">
					<image class="activity-image" src="/static/images/icons/图片 mbIQKTS@1x.png" mode="aspectFill">
					</image>
				</view>
				<view class="activity-middle">
					<text class="activity-name">歌唱比赛</text>
					<text class="activity-desc">校园音乐盛宴</text>
				</view>
				<view class="activity-right">
					<text class="arrow">›</text>
				</view>
			</view>
		</view>

		<!-- 发起活动按钮 -->
		<view class="create-activity-btn" @click="navigateToNewAct">
			<text class="btn-icon">+</text>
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
						pagePath: '/pages/service/activity/delPeo/delPeo'
					},
					activity2: {
						name: '一卡通创新大赛',
						status: 'notApplied',
						pagePath: '/pages/service/activity/delCard/delCard'
					},
					activity3: {
						name: '歌唱比赛',
						status: 'expired',
						pagePath: '/pages/service/activity/delSing/delSing'
					}
				}
			}
		},

		methods: {
			// 跳转到新建活动页面
			navigateToNewAct() {
				uni.navigateTo({
					url: '/pages/service/activity/newAct/newAct',
					success: (res) => {
						console.log('跳转成功')
					},
					fail: (err) => {
						console.error('跳转失败详情:', err)
						// 显示具体错误信息
						uni.showToast({
							title: `跳转失败: ${err.errMsg}`,
							icon: 'none',
							duration: 3000
						})
					}
				})
			},

			navigateToDetail(activityId) {
				const activity = this.activities[activityId]
				if (activity && activity.pagePath) {
					uni.navigateTo({
						url: activity.pagePath,
						fail: (err) => {
							console.error('活动页面跳转失败:', err)
						}
					})
				}
			}
		}
	}
</script>

<style>
	.container {
		padding: 0;
		background-color: white;
		/* 白色背景 */
		min-height: 100vh;
		padding-bottom: 100rpx;
	}

	/* 活动列表 */
	.activity-list {
		padding: 30rpx;
	}

	.activity-item {
		display: flex;
		align-items: center;
		background-color: #fff;
		border-radius: 15rpx;
		padding: 30rpx 25rpx;
		margin-bottom: 20rpx;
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
		margin-bottom: 5rpx;
	}

	.activity-desc {
		font-size: 26rpx;
		color: #666;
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

	/* 创建活动按钮 */
	.create-activity-btn {
		position: fixed;
		right: 30rpx;
		bottom: 120rpx;
		background: linear-gradient(135deg, #007AFF, #0056CC);
		color: white;
		padding: 20rpx 25rpx;
		border-radius: 50rpx;
		display: flex;
		align-items: center;
		box-shadow: 0 8rpx 25rpx rgba(0, 122, 255, 0.3);
		z-index: 99;
	}

	.btn-icon {
		font-size: 36rpx;
		font-weight: bold;
		margin-right: 10rpx;
	}

	.btn-text {
		font-size: 28rpx;
	}

	.create-activity-btn:active {
		transform: scale(0.95);
	}
</style>