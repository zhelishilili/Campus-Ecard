<template>
	<view class="container">
		<!-- 课程表标题 -->
		<view class="timetable-title">课程表</view>

		<!-- 课表主体 -->
		<view class="timetable">
			<!-- 星期标题 -->
			<view class="weekdays">
				<!-- 日期选择器 -->
				<view class="month-selector">
					<picker mode="date" fields="day" :value="selectedDate" @change="onDateChange">
						<view class="picker-text">
							{{ selectedDateDisplay }} <text class="arrow">▼</text>
						</view>
					</picker>
				</view>
				<view v-for="(day, index) in weekDays" :key="index" class="weekday"
					:class="{ active: selectedDayIndex === index }" @click="selectDay(index)">
					{{ day.name }}
					<view v-if="selectedDayIndex === index" class="triangle"></view>
				</view>
			</view>

			<view class="timetable-class">
				<!-- 时间段标题 -->
				<view class="time-slots">
					<view v-for="(slot, index) in timeSlots" :key="index" class="time-slot-title">
					  <text class="time-text">{{ slot }}</text>
					</view>
					<!-- <view v-for="(slot, index) in timeSlots" :key="index" class="time-slot-title">{{ slot }}</view> -->
				</view>

				<!-- 课程内容 -->
				<view class="course-grid">
					<view v-for="(day, dayIndex) in weekDays" :key="dayIndex" class="day-column">
						<view v-for="(slot, slotIndex) in timeSlots" :key="slotIndex" class="time-slot">
							<view v-if="getCourses(day.name, slot).length > 0" class="course-block"
								:style="{ backgroundColor: getCourseColor(day.name, slot) }">
								<view class="course-name">{{ getCourses(day.name, slot)[0].name }}</view>
								<view class="course-location">{{ getCourses(day.name, slot)[0].location }}</view>
							</view>
							<view v-else class="empty-block"></view>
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
			// 获取当前日期
			const today = new Date();
			const currentYear = 2025; // 固定年份为2025
			const currentMonth = today.getMonth() + 1;
			const currentDate = today.getDate();
			
			// 格式化日期为 YYYY-MM-DD
			const formatDate = (date) => {
				const year = date.getFullYear();
				const month = String(date.getMonth() + 1).padStart(2, '0');
				const day = String(date.getDate()).padStart(2, '0');
				return `${year}-${month}-${day}`;
			};
			
			const selectedDate = formatDate(new Date(currentYear, currentMonth - 1, currentDate));
			
			return {
				currentYear,
				currentMonth,
				selectedDate,
				currentWeek: 1,
				selectedDayIndex: 0,
				weekDays: [
					{ name: '周一', date: '' },
					{ name: '周二', date: '' },
					{ name: '周三', date: '' },
					{ name: '周四', date: '' },
					{ name: '周五', date: '' }
				],
				timeSlots: [
					'第1节\n08:00-08:40',
					'第2节\n08:50-09:30',
					'第3节\n09:50-10:30',
					'第4节\n10:40-11:20',
					'第5节\n14:00-14:40',
					'第6节\n14:50-15:30',
					'第7节\n15:50-16:30',
					'第8节\n16:40-17:20',
					'第9节\n19:00-20:30'
				],
				courseData: {
					'周一': {
						'第1节\n08:00-08:40': [{
							name: '高等数学',
							location: '教A-101'
						}],
						'第2节\n08:50-09:30': [{
							name: '大学英语',
							location: '教B-203'
						}],
						'第4节\n09:50-11:20': [{
							name: '程序设计',
							location: '实验楼305'
						}],
					},
					'周二': {
						'第1节\n08:00-08:40': [{
							name: '数据结构',
							location: '教C-402'
						}],
						'第5节\n14:00-14:40': [{
							name: '体育',
							location: '体育馆'
						}],
					},
					'周三': {
						'第2节\n08:50-09:30': [{
							name: '大学物理',
							location: '教A-201'
						}],
						'第4节\n10:40-11:20': [{
							name: '线性代数',
							location: '教B-102'
						}],
					},
					'周四': {
						'第1节\n08:00-08:40': [{
							name: '计算机网络',
							location: '实验楼301'
						}],
						'第7节\n15:50-16:30': [{
							name: '选修课',
							location: '教D-105'
						}],
					},
					'周五': {
						'第2节\n08:50-09:30': [{
							name: '软件工程',
							location: '教C-303'
						}],
						'第4节\n09:50-10:30': [{
							name: '数据库原理',
							location: '实验楼303'
						}],
					},
				},
				courseColors: {
					'高等数学': '#ff6f61',
					'大学英语': '#ffcc5c',
					'程序设计': '#4ecdc4',
					'数据结构': '#a1ff33',
					'体育': '#ffad5a',
					'大学物理': '#ff6f61',
					'线性代数': '#ffcc5c',
					'计算机网络': '#4ecdc4',
					'选修课': '#a1ff33',
					'软件工程': '#ffad5a',
					'数据库原理': '#ff6f61',
				}
			};
		},

		computed: {
			// 显示选中的日期
			selectedDateDisplay() {
				const date = new Date(this.selectedDate);
				return `${date.getMonth() + 1}月${date.getDate()}日`;
			}
		},

		mounted() {
			this.updateWeekDays(); // 初始化周范围
		},

		methods: {
			// 日期选择
			onDateChange(e) {
				this.selectedDate = e.detail.value;
				this.updateWeekDays();
			},

			// 选择日期
			selectDay(index) {
				this.selectedDayIndex = index;
			},

			// 更新周日期显示
			updateWeekDays() {
				const selectedDate = new Date(this.selectedDate);
				const dayOfWeek = selectedDate.getDay(); // 0=周日, 1=周一...
				
				// 计算当前周的周一
				const monday = new Date(selectedDate);
				const dayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek; // 如果是周日，需要减去6天
				monday.setDate(selectedDate.getDate() + dayOffset);
				
				// 更新周数
				this.updateWeekNumber(monday);
				
				// 更新每天的日期显示
				for (let i = 0; i < 5; i++) {
					const date = new Date(monday);
					date.setDate(monday.getDate() + i);
					this.weekDays[i].date = `${date.getMonth() + 1}月${date.getDate()}日`;
				}
				
				// 设置选中的日期索引
				this.selectedDayIndex = dayOfWeek === 0 ? 4 : dayOfWeek - 1;
			},
			
			// 更新周数
			updateWeekNumber(monday) {
				// 假设学年从9月1日开始
				const schoolYearStart = new Date(this.currentYear, 8, 1); // 9月1日
				const startDayOfWeek = schoolYearStart.getDay();
				
				// 计算9月1日所在周的周一
				const firstMonday = new Date(schoolYearStart);
				const firstMondayOffset = startDayOfWeek === 0 ? 1 : startDayOfWeek > 1 ? 1 - startDayOfWeek : 0;
				firstMonday.setDate(schoolYearStart.getDate() + firstMondayOffset);
				
				// 计算当前日期是第几周
				const diffTime = monday - firstMonday;
				const diffWeeks = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 7));
				this.currentWeek = diffWeeks + 1;
			},

			// 获取某天某节的课程
			getCourses(day, timeSlot) {
				return this.courseData[day]?.[timeSlot] || [];
			},

			// 获取课程颜色
			getCourseColor(day, timeSlot) {
				const course = this.getCourses(day, timeSlot)[0];
				return course ? this.courseColors[course.name] || '#5470c6' : '#f5f5f5';
			}
		}
	};
</script>

<style>
	.container {
		padding: 20rpx;
		background-color: #f5f5f5;
		min-height: 100vh;
	}

	.timetable-title {
		text-align: center;
		font-size: 36rpx;
		font-weight: bold;
		margin: 20rpx 0;
		color: #333;
	}

	.timetable {
		background-color: #fff;
		border-radius: 10rpx;
		overflow: hidden;
		box-shadow: 0 2rpx 6rpx rgba(0, 0, 0, 0.1);
	}

	.weekdays {
		display: flex;
		background-color: #f0f0f0;
		border-bottom: 1rpx solid #ddd;
	}

	.month-selector {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: #f8f8f8;
		border-right: 1rpx solid #ddd;
	}

	.picker-text {
		font-size: 26rpx;
		color: #333;
		font-weight: bold;
		width: 166rpx;
		text-align: center;
	}

	.arrow {
		margin-left: 10rpx;
		font-size: 20rpx;
		color: #999;
	}

	.weekday {
		flex: 1;
		text-align: center;
		padding: 20rpx 0;
		font-size: 26rpx;
		color: #333;
		font-weight: bold;
		position: relative;
		border-right: 1rpx solid #ddd;
	}

	.weekday:last-child {
		border-right: none;
	}

	.weekday.active {
		color: #e54d42;
	}

	.triangle {
		width: 0;
		height: 0;
		border-left: 10rpx solid transparent;
		border-right: 10rpx solid transparent;
		border-top: 10rpx solid #e54d42;
		position: absolute;
		top: 10rpx;
		left: 50%;
		transform: translateX(-50%);
	}

	.timetable-class {
		display: flex;
	}

	.time-slots {
		display: flex;
		flex-direction: column;
		width: 160rpx;
		background-color: #f8f8f8;
		flex-shrink: 0;
	}

	.time-slot-title {
		text-align: center;
		padding: 20rpx 10rpx;
		font-size: 22rpx;
		color: #666;
		height: 120rpx;
		border-bottom: 1rpx solid #eee;
		display: flex;
		align-items: center;
		justify-content: center;
		line-height: 1.4;
	}

	.course-grid {
		display: flex;
		flex-grow: 1;
	}

	.day-column {
		flex: 1;
		display: flex;
		flex-direction: column;
		border-right: 1rpx solid #eee;
	}

	.day-column:last-child {
		border-right: none;
	}

	.time-slot {
		flex: 1;
		min-height: 120rpx;
		border-bottom: 1rpx solid #eee;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.course-block {
		width: 90%;
		height: 90%;
		border-radius: 8rpx;
		padding: 10rpx;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		box-shadow: 0 2rpx 6rpx rgba(0, 0, 0, 0.1);
	}

	.course-name {
		font-size: 24rpx;
		color: #fff;
		font-weight: bold;
		text-align: center;
		margin-bottom: 5rpx;
	}

	.course-location {
		font-size: 20rpx;
		color: rgba(255, 255, 255, 0.9);
		text-align: center;
	}

	.empty-block {
		width: 100%;
		height: 100%;
	}
	
	
</style>