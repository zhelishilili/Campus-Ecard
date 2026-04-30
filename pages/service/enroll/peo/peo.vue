<template>
	<view class="container">
		<view class="he">
			<view class="zuo"></view>
			<view class="header1">
				<image src="/static/images/返回.png" mode="aspectFill"></image>
				<text class="back-button" @click="goBack">返回</text>
			</view>
		</view>

			<!-- 活动名称 -->
			<view class="title-center">
				<text class="main-title" ><b>2025年度人工智能交流大会</b></text>
			</view>

		<view class="content">
			<!-- 活动基本信息 -->
			<view class="info-section">
				<text class="info-item">发布时间：2025-06-06</text>
				<text class="info-item">浏览量：2580次</text>
			</view>



			<!-- 主办单位 -->
			<view class="section">
				<text class="section-title">一、主办单位</text>
				<text class="section-content">全球人工智能研究院</text>
			</view>

			<!-- 活动时间 -->
			<view class="section">
				<text class="section-title">二、活动时间</text>
				<text class="section-content">2025年11月15日 09:00 - 17:00</text>
			</view>

			<!-- 活动地点 -->
			<view class="section">
				<text class="section-title">三、活动地点</text>
				<text class="section-content">国际会议中心，A1大厦，上海市</text>
			</view>

			<!-- 活动背景 -->
			<view class="section">
				<text class="section-title">四、活动背景</text>
				<text class="section-content">
					随着人工智能技术的飞速发展，它正在改变着各行各业的面貌。从智能医疗到自动驾驶，从智能家居到工业自动化，人工智能的应用无处不在。本次大会将汇聚国内外知名的AI专家、学者、企业领袖，共同探讨人工智能的最新技术、发展趋势和应用前景。
				</text>
			</view>

			<!-- 活动亮点 -->
			<view class="section">
				<text class="section-title">五、活动亮点</text>
				<view class="highlight-list">
					<text class="highlight-item">✓ 顶尖专家分享</text>
					<text class="highlight-item">✓ 行业前沿技术展示</text>
					<text class="highlight-item">✓ 圆桌讨论</text>
					<text class="highlight-item">✓ 技术工作坊</text>
					<text class="highlight-item">✓ 创新展示</text>
				</view>
			</view>

			<!-- 参与方式 -->
			<view class="section">
				<text class="section-title">六、参与方式</text>
				<text class="section-content">线上注册：请访问活动官网（www.ai-conference2025.com）完成在线报名。</text>
			</view>

			<!-- 门票费用 -->
			<view class="section">
				<text class="section-title">七、门票费用</text>
				<view class="ticket-list">
					<text class="ticket-item">普通票：￥800</text>
					<text class="ticket-item">学生票：￥400</text>
					<text class="ticket-item">VIP票：￥1500（包含优先入场、贵宾座位及午餐）</text>
				</view>
			</view>

			<!-- 特别提醒 -->
			<view class="section">
				<text class="section-title">八、特别提醒</text>
				<text class="section-content">
					大会将提供同声传译服务，支持中文、英文等多语言交流。
					参会者需提前报名并获取入场券，现场不接受现场注册。
				</text>
			</view>

			<!-- 联系我们 -->
			<view class="section">
				<text class="section-title">九、联系我们</text>
				<text class="contact-item">官方邮箱：info@ai-conference2025.com</text>
				<text class="contact-item">热线电话：400-123-4567</text>
			</view>
		</view>

		<!-- 报名按钮（浮动） -->
		<view class="action-section">
			<button 
				class="register-btn" 
				:class="{ 'registeredd': isRegisteredd }" 
				@click="registerNow"
			>
				{{ isRegisteredd ? '已报名' : '报名' }}
			</button>
		</view>
	</view>
</template>

<script>
export default {
  data() {
    return { isRegisteredd: false };
  },
  onLoad() {
    this.isRegisteredd = !!uni.getStorageSync('isRegisteredd');
  },
  methods: {
    goBack() { uni.navigateBack(); },
    registerNow() {
      const newValue = !this.isRegisteredd;
      this.isRegisteredd = newValue;
      uni.setStorageSync('isRegisteredd', newValue);
      uni.showToast({
        title: newValue ? '报名成功' : '已取消报名',
        icon: newValue ? 'success' : 'none'
      });
    }
  }
};
</script>

<style>
	.container {
		background-color: #ffffff;
		padding: 20px;
		padding-bottom: 80rpx;
	}

	.he {
		background-color: transparent;
		display: flex;
		justify-content: space-between;
		padding: 10px 64rpx;
	}

	.zuo {
		weight: 100px;
		height: 20px;
	}
.title-center {
  text-align: center;
  word-break: break-word;    /* 长单词或中文也能正常换行 */
  padding: 0 30rpx;          /* 左右留边，避免文字贴边 */
}
	.main-title {
		font-size: 27px;
		color: #333;
		font-weight: bold;
	}
	.header1 {
		display: inline-flex;
		align-items: center;
		border: 1px solid #007bff;
		background-color: rgba(0, 123, 255, 0.1);
		color: #007bff;
		padding: 10rpx 10rpx;
		margin-top: 10rpx;
	}

	.header1 image {
		width: 40rpx;
		height: 40rpx;
		margin-right: 10rpx;
	}

	.back-button {
		font-size: 16px;
		margin-right: 10px;
	}

	.title {
		font-size: 18px;
		font-weight: bold;
	}

	.content {
		line-height: 1.6;
	}

.info-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 30rpx;
  margin-bottom: 20px;
}
	.section {
		margin-bottom: 25px;
	}

	.section-title {
		font-size: 16px;
		font-weight: bold;
		color: black;
		margin-bottom: 8px;
		display: block;
	}

	.section-content {
		font-size: 14px;
		color: #333;
	}

	.info-item {
		font-size: 14px;
		color: #666;
		margin-bottom: 5px;
		display: block;
	}

	.highlight-list,
	.ticket-list {
		padding-left: 20px;
	}

	.highlight-item,
	.ticket-item {
		font-size: 14px;
		color: #333;
		margin-bottom: 5px;
		display: block;
	}

	.contact-item {
		font-size: 14px;
		color: #666;
		margin-bottom: 5px;
	}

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

	.register-btn.registeredd {
		background-color: #ccc;
	}
</style>
