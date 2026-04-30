<template>
  <view class="detail-container">
    <view class="header" style="background-color: #007bff;">
      <text class="title">{{ title }}</text>
    </view>

    <view class="content">
      <!-- 社保卡银行账户代绑定 -->
      <view v-if="type === 'socialCardBankAccount'" class="social-card-section">
        <view class="social-card-item" @click="goToBindPage">
          <text class="social-card-label">我的社保银行卡</text>
          <text class="social-card-status">{{ socialCardStatus }}</text>
        </view>
      </view>

      <!-- 我的社保卡模块 -->
      <view v-if="type === 'mySocialCard'" class="card-list">
        <view class="card-item" v-for="(card, index) in cards" :key="index">
          <image class="card-image" :src="card.image" mode="aspectFill"></image>
         <view class="card-info">
            <text class="card-name">{{ card.name }}</text>
            <text class="card-number">{{ card.number }}</text>
          </view>
        </view>
      </view>

      <!-- 其他模块 -->
      <view v-if="type === 'personalPension'" class="card-list">
        <view class="card-item">
          <image class="card-image" :src="pensionCards[0].image" mode="aspectFill"></image>
          <view class="card-info">
            <text class="card-name">{{ pensionCards[0].name }}</text>
            <text class="card-number">{{ pensionCards[0].number }}</text>
          </view>
        </view>
      </view>

      <!-- 未绑定状态显示 -->
      <view v-if="type === 'bankCardManagement'" class="empty-state">
        <text class="empty-text">暂未绑定</text>
      </view>

      <view v-if="type === 'orderManagement'" class="empty-state">
        <text class="empty-text">暂无订单</text>
      </view>

      <!-- 亲情服务 -->
      <view v-if="type === 'exclusiveService'" class="service-list">
        <view class="service-item">
          
          <text class="service-desc" style="color: aqua;">联系客服</text>
        </view>
      </view>

      <!-- 消息中心 -->
      <view v-if="type === 'messageCenter'" class="message-list">
        <view class="message-item" v-for="(msg, index) in messages" :key="index">
          <text class="message-title">{{ msg.title }}</text>
          <text class="message-time">{{ msg.time }}</text>
        </view>
      </view>

      <!-- 积分商城 -->
      <view v-if="type === 'integralMall'" class="points-section">
        <view class="points-header">
          <text class="points-label">当前积分</text>
          <text class="points-value">{{ points }}</text>
        </view>
        <view class="empty-state">
          <text class="empty-text">暂无积分</text>
        </view>
      </view>

      <!-- 帮助中心 -->
      <view v-if="type === 'helpCenter'" class="help-list">
        <view class="help-item">
          <text class="help-question">小程序使用手册</text>
          <text class="help-answer">这是一个使用手册，帮助你了解如何使用小程序。</text>
        </view>
        <view class="help-item">
          <text class="help-question">例子</text>
          <text class="help-answer">这是一个使用例子，展示了如何操作。</text>
        </view>
        <view class="help-item">
          <text class="help-question">购物可换取积分</text>
          <text class="help-answer">购物可以获得积分，积分可以用来兑换商品减免券。</text>
        </view>
      </view>

      <!-- 设置 -->
      <view v-if="type === 'settings'" class="settings-list">
        <view class="settings-item" v-for="(setting, index) in settings" :key="index">
          <text class="setting-name">{{ setting.name }}</text>
          <switch :checked="setting.checked" @change="toggleSetting(index)" />
        </view>
      </view>

      <!-- 隐私政策 -->
      <view v-if="type === 'privacyPolicy'" class="privacy-policy">
        <text class="policy-title">隐私政策</text>
        <view class="policy-content">
          <text class="policy-text">{{ privacyText }}</text>
        </view>
      </view>

      <!-- 默认的详情内容 -->
      <view v-if="!type" class="default-detail">
        <text class="default-text">这是一个通用的详情页面，您可以在这里查看详细内容。</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      type: '', // 当前页面的类型
      title: '',
      socialCardStatus: '待绑定', // 默认状态为待绑定
      // 社保卡数据
      cards: [
        { name: '社保卡', number: '**** **** **** 1234', image: '/static/images/card.png' },
        { name: '社保卡', number: '**** **** **** 2345', image: '/static/images/card.png' },
        { name: '社保卡', number: '**** **** **** 3456', image: '/static/images/card.png' },
        { name: '社保卡', number: '**** **** **** 4567', image: '/static/images/card.png' }
      ],
      // 个人养老金数据
      pensionCards: [
        { name: '养老金账户', number: '**** **** **** 5678', image: '/static/images/pension.png' }
      ],
      services: [
        { name: '客服', description: '联系客服' }
      ],
      messages: [
        { title: '系统通知', time: '2025-06-15' },
        { title: '活动提醒', time: '2025-06-10' },
        { title: '账户变更', time: '2025-06-09' },
        { title: '服务升级', time: '2025-06-08' },
        { title: '促销活动', time: '2025-06-07' },
        { title: '优惠券到账', time: '2025-06-06' },
        { title: '积分变动', time: '2025-06-05' },
        { title: '系统维护', time: '2025-06-04' }
      ],
      points: 0, // 当前积分
      // 积分商城商品
      products: [
        { name: '话费充值券', points: 500, image: '/static/images/phone.png' },
        { name: '购物优惠券', points: 800, image: '/static/images/coupon.png' }
      ],
      helps: [
        { question: '小程序使用手册', answer: '这是一个使用手册，帮助你了解如何使用小程序。' },
        { question: '例子', answer: '这是一个使用例子，展示了如何操作。' },
        { question: '购物可换取积分', answer: '购物可以获得积分，积分可以用来兑换商品减免券。' }
      ],
      privacyText: '我们重视您的隐私保护，本应用仅收集必要信息用于提供服务...',
      settings: [
        { name: '消息提醒', checked: true },
        { name: '自动更新', checked: false }
      ]
    };
  },
  onLoad(options) {
    this.type = options.type || 'mySocialCard'; // 默认显示“我的社保卡”
    this.setTitle();
  },
  methods: {
    setTitle() {
      const titles = {
        mySocialCard: '我的社保卡',
        socialCardBankAccount: '社保卡银行账户代绑定',
        personalPension: '个人养老金',
        orderManagement: '订单管理',
        exclusiveService: '亲情服务',
        messageCenter: '消息中心',
        integralMall: '积分商城',
        helpCenter: '帮助中心',
        privacyPolicy: '隐私政策',
        settings: '设置',
        bankCardManagement: '银行卡管理'
      };
      this.title = titles[this.type] || '详情';
    },
    goToBindPage() {
      // 跳转到社保卡银行账户代绑定页面
      this.type = 'socialCardBankAccount';
      this.socialCardStatus = '待绑定'; // 更新为已绑定
    },
    toggleSetting(index) {
      this.settings[index].checked = !this.settings[index].checked;
    }
  }
};
</script>

<style scoped>
.detail-container {
  padding: 20px;
  background-color: #f0f0f0;
}

.header {
  padding: 16px;
  text-align: center;
}

.title {
  font-size: 24px;
  color: #fff;
}

.social-card-section {
  background-color: #fff;
  border-radius: 8px;
  padding: 16px;
}

.social-card-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background-color: #f0f8ff;
  border-radius: 8px;
  cursor: pointer;
}

.social-card-label {
  font-size: 16px;
}

.social-card-status {
  font-size: 16px;
  color: #007bff;
}

.card-list {
  margin-top: 20px;
}

.card-item {
  display: flex;
  align-items: center;
  padding: 12px;
  background-color: #fff;
  border-radius: 8px;
  margin-bottom: 12px;
}

.card-image {
  width: 60px;
  height: 40px;
  margin-right: 12px;
}

.card-info {
  display: flex;
  flex-direction: column;
}

.card-name {
  font-size: 16px;
  font-weight: bold;
}

.card-number {
  font-size: 14px;
  color: #666;
}

.empty-state {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
}

.empty-text {
  font-size: 16px;
  color: #999;
}
</style>
