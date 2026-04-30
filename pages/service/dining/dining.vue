<template>
	<view class="container">
		<view class="header">
			<text class="header-title">每周食谱</text>
		</view>
		
		<view class="table-container">
			<!-- 表头 -->
			<view class="table-header">
				<view class="header-cell date-header">日期</view>
				<view class="header-cell">菜名</view>
				<view class="header-cell">总重(g)</view>
				<view class="header-cell">蛋白质(g)</view>
				<view class="header-cell">碳水(g)</view>
			</view>
			
			<!-- 表格内容 -->
			<view class="table-content">
				<!-- 表格行 -->
				<view class="table-row">
					<view class="date-cell">12月9日</view>
					<view class="data-cells">
						<view class="food-row">
							<view class="food-cell">面筋小白菜</view>
							<view class="food-cell">100g</view>
							<view class="food-cell">5g</view>
							<view class="food-cell"></view>
						</view>
						<view class="food-row">
							<view class="food-cell">雪菜如意菜</view>
							<view class="food-cell">85g</view>
							<view class="food-cell">15g</view>
							<view class="food-cell"></view>
						</view>
						<view class="food-row">
							<view class="food-cell">西红柿蛋汤</view>
							<view class="food-cell">20g</view>
							<view class="food-cell">10g</view>
							<view class="food-cell"></view>
						</view>
					</view>
				</view>
				
				<!-- 连接行 -->
				<view class="connection-row">
					<view class="connection-cell"></view>
					<view class="connection-data"></view>
				</view>
				
				<!-- 12月10日 -->
				<view class="table-row">
					<view class="date-cell">12月10日</view>
					<view class="data-cells">
						<view class="food-row">
							<view class="food-cell">红烧大排</view>
							<view class="food-cell">100g</view>
							<view class="food-cell"></view>
							<view class="food-cell"></view>
						</view>
						<view class="food-row">
							<view class="food-cell">绿笋炒蛋</view>
							<view class="food-cell">75g</view>
							<view class="food-cell">35g</view>
							<view class="food-cell"></view>
						</view>
						<view class="food-row">
							<view class="food-cell">青椒香干</view>
							<view class="food-cell">50g</view>
							<view class="food-cell">25g</view>
							<view class="food-cell"></view>
						</view>
						<view class="food-row">
							<view class="food-cell">蚝油生菜</view>
							<view class="food-cell">100g</view>
							<view class="food-cell">25g</view>
							<view class="food-cell"></view>
						</view>
						<view class="food-row">
							<view class="food-cell">肉丝冬瓜汤</view>
							<view class="food-cell">20g</view>
							<view class="food-cell">5g</view>
							<view class="food-cell"></view>
						</view>
						<view class="food-row">
							<view class="food-cell">香蕉</view>
							<view class="food-cell">175g</view>
							<view class="food-cell"></view>
							<view class="food-cell"></view>
						</view>
					</view>
				</view>
				
				<!-- 连接行 -->
				<view class="connection-row">
					<view class="connection-cell"></view>
					<view class="connection-data"></view>
				</view>
				
				<!-- 12月11日 -->
				<view class="table-row">
					<view class="date-cell">12月11日</view>
					<view class="data-cells">
						<view class="food-row">
							<view class="food-cell">蒜蓉基围虾</view>
							<view class="food-cell">70g</view>
							<view class="food-cell"></view>
							<view class="food-cell"></view>
						</view>
						<view class="food-row">
							<view class="food-cell">土豆牛肉粒</view>
							<view class="food-cell">75g</view>
							<view class="food-cell">75g</view>
							<view class="food-cell"></view>
						</view>
						<view class="food-row">
							<view class="food-cell">煸炒大青菜</view>
							<view class="food-cell">100g</view>
							<view class="food-cell"></view>
							<view class="food-cell"></view>
						</view>
						<view class="food-row">
							<view class="food-cell">榨菜粉皮</view>
							<view class="food-cell">55g</view>
							<view class="food-cell">5g</view>
							<view class="food-cell"></view>
						</view>
						<view class="food-row">
							<view class="food-cell">紫菜蛋花汤</view>
							<view class="food-cell">10g</view>
							<view class="food-cell">5g</view>
							<view class="food-cell"></view>
						</view>
						<view class="food-row">
							<view class="food-cell">粗粮饭</view>
							<view class="food-cell"></view>
							<view class="food-cell"></view>
							<view class="food-cell"></view>
						</view>
					</view>
				</view>
				
				<!-- 连接行 -->
				<view class="connection-row">
					<view class="connection-cell"></view>
					<view class="connection-data"></view>
				</view>
				
				<!-- 12月12日 -->
				<view class="table-row">
					<view class="date-cell">12月12日</view>
					<view class="data-cells">
						<view class="food-row">
							<view class="food-cell">糖醋排骨</view>
							<view class="food-cell">125g</view>
							<view class="food-cell"></view>
							<view class="food-cell"></view>
						</view>
						<view class="food-row">
							<view class="food-cell">粟米虾仁</view>
							<view class="food-cell">50g</view>
							<view class="food-cell">55g</view>
							<view class="food-cell">25g</view>
						</view>
						<view class="food-row">
							<view class="food-cell">红烧素鸡</view>
							<view class="food-cell">50g</view>
							<view class="food-cell"></view>
							<view class="food-cell"></view>
						</view>
						<view class="food-row">
							<view class="food-cell">烂糊白菜</view>
							<view class="food-cell">125g</view>
							<view class="food-cell"></view>
							<view class="food-cell"></view>
						</view>
						<view class="food-row">
							<view class="food-cell">鸭血豆腐汤</view>
							<view class="food-cell">15g</view>
							<view class="food-cell">10g</view>
							<view class="food-cell"></view>
						</view>
						<view class="food-row">
							<view class="food-cell">红富士</view>
							<view class="food-cell">175g</view>
							<view class="food-cell"></view>
							<view class="food-cell"></view>
						</view>
					</view>
				</view>
				
				<!-- 连接行 -->
				<view class="connection-row">
					<view class="connection-cell"></view>
					<view class="connection-data"></view>
				</view>
				
				<!-- 12月13日 -->
				<view class="table-row">
					<view class="date-cell">12月13日</view>
					<view class="data-cells">
						<view class="food-row">
							<view class="food-cell">蚝油鸡中翅</view>
							<view class="food-cell">100g</view>
							<view class="food-cell"></view>
							<view class="food-cell"></view>
						</view>
						<view class="food-row">
							<view class="food-cell">油豆腐菜肉</view>
							<view class="food-cell">25g</view>
							<view class="food-cell">20g</view>
							<view class="food-cell"></view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 数据可以在这里定义，然后通过循环渲染
			}
		},
		methods: {
			
		}
	}
</script>

<style scoped>
	.container {
		background-color: #f5f5f5;
		min-height: 100vh;
		padding: 20rpx;
	}
	
	.header {
		text-align: center;
		margin-bottom: 30rpx;
	}
	
	.header-title {
		font-size: 36rpx;
		font-weight: bold;
		color: #333;
	}
	
	.table-container {
		background-color: white;
		border-radius: 10rpx;
		overflow: hidden;
		box-shadow: 0 2rpx 10rpx rgba(0,0,0,0.1);
		border: 2rpx solid white; /* 外部白色边框 */
	}
	
	/* 表头样式 - 绿色背景白色字 */
	.table-header {
		display: flex;
		background-color: #4CAF50; /* 绿色背景 */
		border-bottom: 2rpx solid white; /* 外部白色边框 */
	}
	
	.header-cell {
		flex: 1;
		padding: 20rpx 10rpx;
		text-align: center;
		color: white; /* 白色字体 */
		font-size: 28rpx;
		font-weight: bold;
		border-right: 1rpx solid #e0e0e0; /* 内部灰色边框 */
	}
	
	.header-cell:last-child {
		border-right: 2rpx solid white; /* 外部白色边框 */
	}
	
	.header-cell:first-child {
		border-left: 2rpx solid white; /* 外部白色边框 */
		width: 150rpx; /* 固定宽度 */
		flex: none; /* 取消flex布局，使用固定宽度 */
	}
	
	.date-header {
		width: 150rpx; /* 固定宽度 */
		flex: none; /* 取消flex布局，使用固定宽度 */
	}
	
	/* 表格内容样式 */
	.table-content {
		background-color: white;
	}
	
	/* 表格行 - 包含日期列和数据列 */
	.table-row {
		display: flex;
		border-bottom: 1rpx solid #e0e0e0; /* 内部灰色边框 */
	}
	
	.table-row:last-child {
		border-bottom: 2rpx solid white; /* 外部白色边框 */
	}
	
	/* 日期单元格 - 最左侧整列 */
	.date-cell {
		width: 150rpx; /* 固定宽度，与表头一致 */
		flex: none; /* 取消flex布局，使用固定宽度 */
		padding: 20rpx 10rpx;
		text-align: center;
		font-size: 30rpx;
		font-weight: bold;
		color: #333;
		background-color: #e8f5e9; /* 浅绿色背景 */
		border-right: 1rpx solid #e0e0e0; /* 内部灰色边框 */
		border-left: 2rpx solid white; /* 外部白色边框 */
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 60rpx;
		white-space: nowrap; /* 防止文本换行 */
		overflow: hidden; /* 隐藏溢出内容 */
		text-overflow: ellipsis; /* 文本溢出时显示省略号 */
	}
	
	/* 数据单元格容器 */
	.data-cells {
		flex: 1;
		display: flex;
		flex-direction: column;
	}
	
	/* 食物行 */
	.food-row {
		display: flex;
		flex: 1;
		border-bottom: 1rpx solid #e0e0e0; /* 内部灰色边框 */
	}
	
	.food-row:last-child {
		border-bottom: none;
	}
	
	.food-cell {
		flex: 1;
		padding: 15rpx 10rpx;
		text-align: center;
		font-size: 26rpx;
		color: #333;
		border-right: 1rpx solid #e0e0e0; /* 内部灰色边框 */
		background-color: white;
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 40rpx;
	}
	
	.food-cell:first-child {
		text-align: left;
		padding-left: 20rpx;
		justify-content: flex-start;
	}
	
	.food-cell:last-child {
		border-right: 2rpx solid white; /* 外部白色边框 */
	}
	
	/* 连接行 */
	.connection-row {
		display: flex;
		border-bottom: 1rpx solid #e0e0e0; /* 内部灰色边框 */
	}
	
	.connection-cell {
		width: 150rpx; /* 固定宽度，与日期列一致 */
		flex: none; /* 取消flex布局，使用固定宽度 */
		background-color: #e8f5e9; /* 绿色背景，与表头一致 */
		border-right: 1rpx solid #e0e0e0; /* 内部灰色边框 */
		border-left: 2rpx solid white; /* 外部白色边框 */
		min-height: 10rpx;
	}
	
	/* 连接行的数据部分 */
	.connection-data {
		flex: 1;
		background-color: #e8f5e9; /* 绿色背景，与表头一致 */
		border-right: 2rpx solid white; /* 外部白色边框 */
		min-height: 10rpx;
	}
	
	/* 响应式设计 */
	@media (max-width: 750rpx) {
		.header-cell, .food-cell {
			font-size: 24rpx;
			padding: 12rpx 5rpx;
		}
		
		.date-cell {
			font-size: 26rpx;
			padding: 15rpx 5rpx;
		}
		
		.food-cell:first-child {
			padding-left: 10rpx;
		}
	}
</style>
