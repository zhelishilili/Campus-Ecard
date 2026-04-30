<template>
	<view class="container">
		<!-- 标签页 -->
		<view class="tabs">
			<view :class="['tab', { active: currentTab === 'messages' }]" @click="switchTab('messages')">消息</view>
			<view :class="['tab', { active: currentTab === 'notifications' }]" @click="switchTab('notifications')">通知
			</view>
		</view>

		<!-- 消息列表 -->
		<view class="message-list" v-if="currentTab === 'messages'">
			<view class="message-item" v-for="(item, index) in messages" :key="index"
				@click="goToMessageDetail(item, index)">
				<image class="avatar" :src="item.avatar" mode="aspectFill"></image>
				<view class="content">
					<view class="title">{{ item.title }}</view>
					<view class="description">{{ item.description }}</view>
				</view>
				<view class="time">{{ item.time }}</view>
				<view class="badge" v-if="item.unreadCount > 0">{{ item.unreadCount }}</view>
			</view>
		</view>

		<!-- 通知列表 -->
		<view class="notification-list" v-if="currentTab === 'notifications'">
			<view class="notification-item" v-for="(item, index) in notifications" :key="index"
				@click="goToNotificationDetail(item,index)">
				<image class="icon" :src="item.icon" mode="aspectFill"></image>
				<view class="content">
					<view class="title">{{ item.title }}</view>
					<view class="description">{{ item.description }}</view>
				</view>
				<view class="time">{{ item.time }}</view>
				<view class="badge" v-if="item.unreadCount > 0">{{ item.unreadCount }}</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				currentTab: 'messages',
				messages: [{
						avatar: '/static/images/icons/群组 13 Copy 6 ctX22uT Copy 1@1x.png',
						title: '来自系统的消息',
						description: '系统消息',
						time: '1分钟前',
						unreadCount: 3
					},
					{
						avatar: '/static/images/icons/图片 2 Copy sjQ0MzG Copy 1@1x.png',
						title: '一卡通应用创新大赛',
						description: '我的审核通过了',
						time: '5分钟前',
						unreadCount: 6
					},
					{
						avatar: '/static/images/icons/图片 2 Copy 2 u0dHHXt Copy 1@1x.png',
						title: '子非鱼',
						description: '你参赛了吗',
						time: '5分钟前',
						unreadCount: 2
					}
				],
				notifications: [{
					icon: '/static/images/icons/群组 13 Copy 6 ctX22uT Copy 1@1x.png',
					title: '系统通知',
					description: '重要通知',
					time: '10分钟前',
					unreadCount: 1
				}]
			};
		},
		methods: {
			switchTab(tab) {
				this.currentTab = tab;
			},

			goToMessageDetail(message, index) {
				// 消息点击后将未读数置为0
				this.messages[index].unreadCount = 0;

				// 根据索引跳转到不同页面
				let targetPage;
				switch (index) {
					case 0:
						targetPage = '/pages/message/syMes1/syMes1';
						break;
					case 1:
						targetPage = '/pages/message/syMes2/syMes2';
						break;
					case 2:
						targetPage = '/pages/message/syMes3/syMes3';
						break;
					default:
						targetPage = '/pages/message/syMes4/syMes4';
				}

				uni.navigateTo({
					url: targetPage
				});
			},

			goToNotificationDetail(notification, index) {
				// 通知点击后将未读数置为0
				this.notifications[index].unreadCount = 0;

				// 统一跳转到 syMes4
				uni.navigateTo({
					url: '/pages/message/syMes4/syMes4'
				});
			}
		},
		onShow() {
			// 用户点进来就清零
			if (this.$store.state.unread > 0) {
				this.$store.dispatch('readAll')
				uni.hideTabBarRedDot({
					index: 2
				})
			}
		}




	}
</script>

<style scoped>
	.container {
		font-family: Arial, sans-serif;
	}

	.header {
		background-color: #007bff;
		color: #fff;
		padding: 16px;
		text-align: center;
	}

	.tabs {
		display: flex;
		justify-content: space-around;
		background-color: #f8f8f8;
		padding: 8px 0;
	}

	.tab {
		padding: 8px 16px;
		cursor: pointer;
	}

	.tab.active {
		color: #007bff;
		border-bottom: 2px solid #007bff;
	}

	.message-list,
	.notification-list {
		padding: 16px;
	}

	.message-item,
	.notification-item {
		display: flex;
		align-items: center;
		padding: 12px 0;
		border-bottom: 1px solid #ddd;
	}

	.avatar,
	.icon {
		width: 48px;
		height: 48px;
		border-radius: 50%;
		margin-right: 16px;
	}

	.content {
		flex: 1;
	}

	.title {
		font-size: 16px;
		font-weight: bold;
	}

	.description {
		font-size: 14px;
		color: #666;
	}

	.time {
		font-size: 12px;
		color: #999;
	}

	.badge {
		background-color: red;
		color: #fff;
		padding: 4px 8px;
		border-radius: 16px;
		margin-left: 16px;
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
</style>