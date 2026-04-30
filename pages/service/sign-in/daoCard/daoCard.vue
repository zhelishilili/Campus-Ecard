<template>
	<view class="container">

		<view class="content">
			<view class="he">
				<view class="zuo"></view>
				<view class="header1">
					<image src="/static/images/返回.png" mode="aspectFill"></image>
					<text class="back-button" @click="goBack">返回</text>
				</view>
			</view>
			<view class="title-wrapper">
				<text class="main-title"><b>京津冀社保卡“一卡通”应用创新大赛公告</b></text>
			</view>
			<!-- 大赛基本信息 -->
			<view class="info-section">
				<text class="info-item">时间：2025-06-06</text>
				<text class="info-item">浏览量：1633次</text>
			</view>
			<view class="info-shou">
				<text>&nbsp;&nbsp;&nbsp;&nbsp;按照《河北省人力资源和社会保障厅&nbsp;北京市人力资源和社会保障局
					&nbsp;天津市人力资源和社会保障局 应用创新大赛的通知》&nbsp;冀人社函〔2025〕50号）安排部署，2025年9月将举办京津冀社
					保卡“一卡通”应用创新大赛（以下简称大赛）。现将有关事宜公告如下：\n</text>
			</view>
			<!-- 一、大赛主题 -->
			<view class="section">
				<text class="section-title">一、大赛主题\n\n</text>
				<text class="section-content">创新驱动 智领未来</text>
			</view>

			<!-- 二、组织单位 -->
			<view class="section">
				<text class="section-title">二、组织单位\n\n</text>
				<view class="sub-section">
					<text class="sub-title">(一) 主办单位\n\n</text>
					<text class="section-content">河北省人力资源和社会保障厅、北京市人力资源和社会保障局、天津市人力资源和社会保障局</text>
				</view>
				<view class="sub-section">
					<text class="sub-title">(二) 承办单位\n\n</text>
					<text class="section-content">中国工商银行股份有限公司河北省分行</text>
				</view>
				<view class="sub-section">
					<text class="sub-title">(三) 执行单位\n\n</text>
					<text class="section-content">河北日报文化传媒有限公司、国投人力资源服务有限公司</text>
				</view>
			</view>

			<!-- 三、参赛对象 -->
			<view class="section">
				<text class="section-title">三、参赛对象\n\n</text>
				<text
					class="section-content">全国范围内党政机关、企事业单位、社会团体、其他团体组织及个人（团队成员≤10人，含负责人）均可报名，团队所有成员必须为作品的实际参与者，在作品的策划、设计、研发、实施过程中发挥实质性作用。其中校园组（应用开发赛道）仅限全日制在校生，允许跨学校组建团队，以作品负责人所属学校为申报学校，指导老师≤2人。</text>
			</view>

			<!-- 四、赛道设置 -->
			<view class="section">
				<text class="section-title">四、赛道设置\n\n</text>
				<text class="section-content">大赛共设3个赛道，分别为社保卡宣传赛道、应用开发赛道、应用案例选拔赛道。</text>

				<view class="sub-section">
					<text class="sub-title">社保卡宣传赛道\n\n</text>
					<text
						class="section-content">面向社会征集推文、长图、海报、创意视频、文创产品等社保卡“一卡通”宣传作品，以多角度、多渠道、多形式开展具有京津冀地域特色的文化宣传，提升公众对社保卡“一卡通”的认知度。</text>
				</view>

				<view class="sub-section">
					<text class="sub-title">应用开发赛道\n\n</text>
					<text
						class="section-content">该赛道设有两个组别，分别是校园组和社会组（包含机关、企事业单位、社会团体、其他团体组织、个人）。鼓励相关个人、团体开发社保卡在各民生服务场景的应用程序，挖掘社保卡在智能终端适配、数据共享等领域的潜力，为拓展服务场景提供技术支撑。</text>
				</view>

				<view class="sub-section">
					<text class="sub-title">应用案例选拔赛道\n\n</text>
					<text
						class="section-content">面向社会征集现有社保卡应用场景案例，例如在政务服务、交通出行、医疗保障、文化旅游等领域的应用，推广社保卡优秀案例，服务更多群众，进一步便民利民惠民。</text>
				</view>
			</view>

			<!-- 五、奖项设置 -->
			<view class="section">
				<text class="section-title">五、奖项设置\n\n</text>

				<view class="sub-section">
					<text class="sub-title">社保卡宣传赛道\n\n</text>
					<text class="award-item">一等奖（1名）：奖金10000元，荣誉证书。\n\n</text>
					<text class="award-item">二等奖（2名）：奖金5000元，荣誉证书。\n\n</text>
					<text class="award-item">三等奖（3名）：奖金3000元，荣誉证书。\n\n</text>
					<text class="award-item">优秀作品奖（4名）：荣誉证书。\n\n</text>
				</view>

				<view class="sub-section">
					<text class="sub-title">应用开发赛道（校园组）\n\n</text>
					<text class="award-item">一等奖（1名）：奖金20000元，荣誉证书。\n\n</text>
					<text class="award-item">二等奖（2名）：奖金10000元，荣誉证书。\n\n</text>
					<text class="award-item">三等奖（3名）：奖金5000元，荣誉证书。\n\n</text>
					<text class="award-item">优秀作品奖（4名）：荣誉证书。\n\n</text>
				</view>

				<view class="sub-section">
					<text class="sub-title">应用开发赛道（社会组）\n\n</text>
					<text class="award-item">一等奖（1名）：奖金20000元，荣誉证书。\n\n</text>
					<text class="award-item">二等奖（2名）：奖金10000元，荣誉证书。\n\n</text>
					<text class="award-item">三等奖（3名）：奖金5000元，荣誉证书。\n\n</text>
					<text class="award-item">优秀作品奖（4名）：荣誉证书。\n\n</text>
				</view>

				<view class="sub-section">
					<text class="sub-title">应用案例选拔赛道\n\n</text>
					<text class="award-item">一等奖（1名）：奖金5000元，荣誉证书。\n\n</text>
					<text class="award-item">二等奖（2名）：奖金3000元，荣誉证书。\n\n</text>
					<text class="award-item">三等奖（3名）：奖金2000元，荣誉证书。\n\n</text>
					<text class="award-item">优秀作品奖（4名）：荣誉证书。\n\n</text>
				</view>
			</view>

			<!-- 六、赛程安排 -->
			<view class="section">
				<text class="section-title">六、赛程安排\n\n</text>

				<view class="sub-section">
					<text class="sub-title">(一) 报名及作品提交\n\n</text>
					<text class="section-content">报名时间：2025年5月12日—2025年9月9日\n\n</text>
					<text class="section-content">报名通道：通过“河北人社网”（https://rst.hebei.gov.cn/jjjyktyycxds）
						或“河北人社”微信公众号等渠道注册报名并上传作品。每个作品只能参加一个奖项评选。\n\n</text>
				</view>

				<view class="sub-section">
					<text class="sub-title">(二) 初赛选拔：2025年9月12日—2025年9月16日（线上评审）\n\n</text>
					<text class="section-content">初赛成绩由专家评委专业评分（占50%）和网上大众投票评分（占50%
						）构成，以从高到低的顺序确定进入决赛名单。初赛选拔共产生40个项目入围决赛，其中社保卡宣传赛道10个、
						应用开发赛道（校园组）10个、应用开发赛道（社会组）10个、应用案例选拔赛道10个。\n\n</text>
				</view>

				<view class="sub-section">
					<text class="sub-title">(三) 决赛路演：2025年9月28日（线下）\n\n\n\n</text>
					<text class="section-content">决赛采取参赛选手路演答辩，评委现场打分的方式进行，确定获奖作品名单。\n\n</text>
				</view>
			</view>

			<!-- 七、重要说明 -->
			<view class="section">
				<text class="section-title">七、重要说明\n\n</text>
				<text class="section-content">1. 本次大赛属公益性赛事，不收取任何参赛费用，严禁任何单位与个人借大赛名义牟利。\n\n</text>
				<text class="section-content">2. 参赛项目须为原创作品，符合社会主义核心价值观，符合国家法律法规，严禁抄袭和不当商业行为。\n\n</text>
				<text class="section-content">3. 项目主要申报人应承诺参赛提供的信息真实准确，项目所涉技术知识产权明晰，因信息不实或因知识产权纠纷所造成的后果，
					由项目主要申报人承担相应法律责任。组委会具有就项目材料的真实性向申报人提出必要询问的权利，一经发现存在抄袭、盗用等行为，将取消其参赛资格或追回奖金。\n\n</text>
				<text class="section-content">4.
					项目主要申报人和团队完全本着自愿原则参加本次大赛，参赛即视为同意大赛规程，不得因任何原因要求更改规则或索赔参赛成本。\n\n</text>
				<text class="section-content">5. 获奖作品版权优先归主办方所有，主办方有权用于公益宣传、成果推广等非商业用途。\n\n</text>
				<text class="section-content">6.
					大赛设置的所有奖金均为税前金额，由大赛执行委员会（河北日报文化传媒有限公司）作为唯一发放主体，依法依规实施奖金核发工作。\n\n</text>
				<text class="section-content">7. 因不可抗力因素影响大赛正常进行的，组委会有权对赛程作相应调整或终止比赛。\n\n</text>
				<text class="section-content">8. 组委会保留进一步补充本次大赛规程的意见和最终解释权。未尽事宜，另行通知。\n\n</text>
			</view>

			<!-- 八、联系方式 -->
			<view class="section">
				<text class="section-title">八、联系方式\n\n</text>

				<view class="sub-section">
					<text class="sub-title">(一) 报名咨询\n\n</text>
					<text class="contact-item">电 话：0311-66908121 0311-67562125\n\n</text>
				</view>

				<view class="sub-section">
					<text class="sub-title">(二) 技术咨询\n\n</text>
					<text class="contact-item">电 话：010-88006655\n\n</text>
				</view>

				<view class="sub-section">
					<text class="sub-title">(三) 意见建议\n\n</text>
					<text class="contact-item">邮 箱：jjjyktcxds@163.com\n\n</text>
				</view>
			</view>

			<!-- 操作区域：两个水平按钮 -->
			<view class="action-section">
				<view class="button-group">
					<button class="btn-primary" @click="scanCode">扫一扫签到</button>
					<button class="btn-primary" @click="goToQRCodeCheckIn">二维码签到</button>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				isRegistered: false, // 是否已报名
			};
		},
		onShow() {
			// 检查是否有签到成功的标记
			const hasSignedIn = uni.getStorageSync('hasSignedIn');
			if (hasSignedIn) {
				uni.showToast({
					title: '签到成功',
					icon: 'success'
				});
				// 清除标记，避免每次进入都提示
				uni.removeStorageSync('hasSignedIn');
			}

			// 同时也可以重新检查报名状态等
			const registered = uni.getStorageSync('isRegistered');
			this.isRegistered = !!registered;
		},
		methods: {
			goBack() {
				uni.navigateBack();
			},
			// 调用小程序二维码模块
			scanCode() {
			  uni.scanCode({
			    onlyFromCamera: true,
			    scanType: ['qrCode'],
			    success: (res) => {
			      // 只要是二维码就视为签到成功（业务层可自行校验 res.result）
			      uni.setStorageSync('checkIn', { ok: true, data: res.result });
			      uni.navigateBack();          // 退回公告页
			    },
			    fail: (e) => {
			      if (e.errMsg !== 'scanCode:fail cancel') {
			        uni.showToast({ title: '扫码失败', icon: 'none' });
			      }
			    }
			  });
			},
			goToQRCodeCheckIn() {
				uni.navigateTo({
					url: '/pages/index/TQRCode/TQRCode'
				});
			}
		}
	};
</script>

<style scoped>
	.container {
		background-color: #f8f8f8;
		min-height: 100vh;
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

	.header1 {
		display: inline-flex;
		/* 让容器根据内容大小自动调整宽高 */
		align-items: center;
		border: 1px solid #007bff;
		background-color: rgba(0, 123, 255, 0.1);
		color: #007bff;
		padding: 10rpx 10rpx;
		/* 给容器适当的内边距 */
		margin-top: 10rpx;

	}


	.header1 image {
		width: 40rpx;
		height: 40rpx;
		margin-right: 10rpx;
		/* 图片和文字之间的间距 */
	}



	.back-button {
		margin-right: 15px;
		font-size: 16px;
	}

	.title-wrapper {
		text-align: center;
		padding: 20rpx;
		word-break: break-word;
	}

	.main-title {
		font-size: 27px;
		color: #333;
		font-weight: bold;
	}

	.title {
		font-size: 18px;
		font-weight: bold;
	}

	.content {
		padding: 20px;
		margin: 20rpx;
		background-color: white;
	}

	.section {
		margin-bottom: 20px;
		background-color: white;
		border-radius: 8px;
		padding: 15px;
	}

	.section-title {
		font-size: 16px;
		font-weight: bold;
		margin-bottom: 10px;
		color: #333;
	}

	.info-section {
		text-align: center;
		background-color: white;
		padding: 15px;
		border-radius: 8px;
		margin-bottom: 20px;
	}

	.info-item {
		font-size: 14px;
		color: #666;
		margin-bottom: 5px;
		margin-right: 60rpx;
	}

	.sub-section {
		margin-bottom: 15px;
	}

	.sub-title {
		font-size: 14px;
		font-weight: bold;
		margin-bottom: 5px;
		color: #333;
	}

	.section-content {
		font-size: 14px;
		line-height: 1.6;
		color: #666;
	}

	.award-item {
		font-size: 14px;
		color: #666;
		margin-bottom: 5px;
	}

	.contact-item {
		font-size: 14px;
		color: #666;
		margin-bottom: 5px;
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

	.register-btn.registered {
		background-color: #ccc;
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

	.button-group {
		display: flex;
		justify-content: center;
		gap: 20rpx;
		/* 两个按钮之间的间距 */
	}

	.btn-primary {
		width: 220rpx;
		/* 可根据需要调整 */
		height: 80rpx;
		line-height: 80rpx;
		background-color: #007aff;
		color: white;
		border-radius: 40px;
		font-size: 28rpx;
		border: none;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	/* 如果需要悬停效果（H5）可加 */
	.btn-primary:active {
		background-color: #0066cc;
	}
</style>