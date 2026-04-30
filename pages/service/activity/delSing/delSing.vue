<template>
	<view class="container">
		<!-- 返回头部 -->
		<view class="he">
			<view class="zuo"></view>
			<view class="header1" @click="goBack">
				<image src="/static/images/返回.png" mode="aspectFill"></image>
				<text class="back-button">返回</text>
			</view>
		</view>

		<!-- 活动主标题（居中）-->
		<view class="title-center">
			<text class="main-title"><b>2025年度歌唱比赛</b></text>
		</view>

		<!-- 内容区域 -->
		<view class="content">

			<!-- 基本信息：发布时间 + 浏览量 -->
			<view class="info-section">
				<text class="info-item">发布时间：2025-06-06</text>
				<text class="info-item">浏览量：2580次</text>
			</view>

			<!-- 主办单位 -->
			<view class="section">
				<text class="section-title">一、主办单位\n\n</text>
				<text class="section-content">星光文化传媒公司\n\n</text>
			</view>

			<!-- 活动时间 -->
			<view class="section">
				<text class="section-title">二、活动时间\n\n</text>
				<text class="section-content">2025年12月5日 19:00 - 21:30\n\n</text>
			</view>

			<!-- 活动地点 -->
			<view class="section">
				<text class="section-title">三、活动地点\n\n</text>
				<text class="section-content">星光大剧院，重庆市\n\n</text>
			</view>

			<!-- 活动背景 -->
			<view class="section">
				<text class="section-title">四、活动背景\n\n</text>
				<text class="section-content">
					歌唱比赛是展示才艺的舞台，也是让歌声点亮梦想的机会。
					本次比赛将为歌手们提供一个展现自我、赢得荣誉的舞台。
					无论是流行歌手、独立创作人，还是热爱唱歌的业余爱好者，我们都欢迎您的参与！\n\n
				</text>
			</view>

			<!-- 比赛亮点 -->
			<view class="section">
				<text class="section-title">五、比赛亮点\n\n</text>
				<view class="highlight-list">
					<text class="highlight-item">✓ 多元化赛制：初赛、复赛、决赛，多轮淘汰制\n\n</text>
					<text class="highlight-item">✓ 丰厚奖品：一等奖￥10,000 + 签约机会\n\n</text>
					<text class="highlight-item">✓ 评委阵容：业内知名音乐人、制作人等组成评审团\n\n</text>
					<text class="highlight-item">✓ 选手培训：专业声乐培训，资深导师指导\n\n</text>
					<text class="highlight-item">✓ 舞台亮点：现代舞台设计，一流灯光音响\n\n</text>
				</view>
			</view>

			<!-- 参与方式 -->
			<view class="section">
				<text class="section-title">六、参与方式\n\n</text>
				<text class="section-content">报名时间：即日起至2025年11月20日\n\n</text>
				<text class="section-content">报名方式：访问官网填写报名表，提交1分钟试唱视频\n\n</text>
				<text class="section-content">参赛者需年满18岁，上传身份证明\n\n</text>
				<text class="section-content">报名费用：免费\n\n</text>
			</view>

			<!-- 比赛规则 -->
			<view class="section">
				<text class="section-title">七、比赛规则\n\n</text>
				<text class="section-content">参赛歌曲需为原创或翻唱（版权合法）\n\n</text>
				<text class="section-content">现场提供伴奏音响设备，可自带乐器\n\n</text>
			</view>

			<!-- 特别提示 -->
			<view class="section">
				<text class="section-title">八、特别提示\n\n</text>
				<text class="section-content">活动将全程直播，观众票￥100（限量发售）\n\n</text>
				<text class="section-content">优秀选手将有机会参与星光大剧院演出\n\n</text>
			</view>

			<!-- 联系我们 -->
			<view class="section">
				<text class="section-title">九、联系我们\n\n</text>
				<text class="contact-item">官方邮箱：contest@starlightmusic2025.com\n\n</text>
				<text class="contact-item">热线电话：400-789-1234\n\n</text>
				<text class="contact-item">官方微信：star_music_2025\n\n</text>
			</view>

		</view>

<!-- 删除活动按钮（浮动） -->
	<!-- 	<view class="action-section">
			<button 
				class="delete-btn" 
				@click="deleteActivity"
			>
				删除活动
			</button>
		</view> -->
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 模拟活动ID或相关信息
				activityId: 12343 
			};
		},
		methods: {
			goBack() {
				uni.navigateBack();
			},
			// 删除活动的逻辑
			deleteActivity() {
				uni.showModal({
					title: '删除活动',
					content: '确认要删除这个活动吗？此操作不可恢复。',
					success: (res) => {
						if (res.confirm) {
							// 模拟删除操作，可以在这里调用API删除活动
							uni.showToast({
								title: '活动已删除',
								icon: 'success'
							});
							
							// 返回上一页面，并刷新列表
							setTimeout(() => {
								uni.navigateBack({
									delta: 1 // 返回上一页面
								});
							}, 1500);
						}
					}
				});
			}
		}
	}
</script>
<style>
	.container {
		background-color: #ffffff;
		padding: 20px;
		padding-bottom: 80rpx;
		font-family: Arial, sans-serif;
	}

	/* 返回栏样式 */
	.he {
		background-color: transparent;
		display: flex;
		justify-content: space-between;
		padding: 10px 64rpx;
	}

	.zuo {
		width: 100px;
		height: 20px;
	}

	.header1 {
		display: inline-flex;
		align-items: center;
		border: 1px solid #007bff;
		background-color: rgba(0, 123, 255, 0.1);
		color: #007bff;
		padding: 10rpx 20rpx;
		margin-top: 10rpx;
	}

	.header1 image {
		width: 40rpx;
		height: 40rpx;
		margin-right: 10rpx;
	}

	.back-button {
		font-size: 16px;
		color: #007bff;
	}

	/* 主标题居中 */
	.title-center {
		text-align: center;
		word-break: break-word;
		padding: 0 30rpx;
		margin-bottom: 20px;
	}

	.main-title {
		font-size: 27px;
		color: #333;
		font-weight: bold;
	}

	/* 内容区通用样式 */
	.content {
		line-height: 1.6;
	}

	/* 信息栏：发布时间 + 浏览量（两端对齐） */
	.info-section {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 0 30rpx;
		margin-bottom: 25px;
	}

	.info-item {
		font-size: 14px;
		color: #666;
	}

	/* 每个 section 块 */
	.section {
		margin-bottom: 25px;
	}

	.section-title {
		font-size: 16px;
		font-weight: bold;
		color: #000;
		margin-bottom: 8px;
	}

	.section-content {
		font-size: 14px;
		color: #333;
		line-height: 1.5;
	}

	/* 亮点列表 */
	.highlight-list {
		padding-left: 20px;
	}

	.highlight-item {
		font-size: 14px;
		color: #333;
		margin-bottom: 5px;
	}

	/* 联系方式 */
	.contact-item {
		font-size: 14px;
		color: #666;
		margin-bottom: 5px;
	}

	/* 浮动报名按钮 */
	.action-section {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		display: flex;
		justify-content: center;
		padding: 16px;
		background-color: transparent;
		z-index: 999;
	}

	.register-btn {
		width: 160rpx;
		height: 48rpx;
		line-height: 48rpx;
		background-color: #007aff;
		color: white;
		border-radius: 24px;
		font-size: 16px;
		border: none;
	}
	/* 浮动删除按钮 */
	.action-section {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		display: flex;
		justify-content: center;
		padding: 16px;
		background-color: transparent;
		z-index: 999;
	}
	
	.delete-btn {
		width: 160rpx;
		height: 48rpx;
		line-height: 48rpx;
		background-color: red;
		color: white;
		border-radius: 24px;
		font-size: 16px;
		border: none;
	}
</style>