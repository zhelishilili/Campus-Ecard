"use strict";
const common_vendor = require("../../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      type: "",
      // 当前页面的类型
      title: "",
      socialCardStatus: "待绑定",
      // 默认状态为待绑定
      // 社保卡数据
      cards: [
        { name: "社保卡", number: "**** **** **** 1234", image: "/static/images/card.png" },
        { name: "社保卡", number: "**** **** **** 2345", image: "/static/images/card.png" },
        { name: "社保卡", number: "**** **** **** 3456", image: "/static/images/card.png" },
        { name: "社保卡", number: "**** **** **** 4567", image: "/static/images/card.png" }
      ],
      // 个人养老金数据
      pensionCards: [
        { name: "养老金账户", number: "**** **** **** 5678", image: "/static/images/pension.png" }
      ],
      services: [
        { name: "客服", description: "联系客服" }
      ],
      messages: [
        { title: "系统通知", time: "2025-06-15" },
        { title: "活动提醒", time: "2025-06-10" },
        { title: "账户变更", time: "2025-06-09" },
        { title: "服务升级", time: "2025-06-08" },
        { title: "促销活动", time: "2025-06-07" },
        { title: "优惠券到账", time: "2025-06-06" },
        { title: "积分变动", time: "2025-06-05" },
        { title: "系统维护", time: "2025-06-04" }
      ],
      points: 0,
      // 当前积分
      // 积分商城商品
      products: [
        { name: "话费充值券", points: 500, image: "/static/images/phone.png" },
        { name: "购物优惠券", points: 800, image: "/static/images/coupon.png" }
      ],
      helps: [
        { question: "小程序使用手册", answer: "这是一个使用手册，帮助你了解如何使用小程序。" },
        { question: "例子", answer: "这是一个使用例子，展示了如何操作。" },
        { question: "购物可换取积分", answer: "购物可以获得积分，积分可以用来兑换商品减免券。" }
      ],
      privacyText: "我们重视您的隐私保护，本应用仅收集必要信息用于提供服务...",
      settings: [
        { name: "消息提醒", checked: true },
        { name: "自动更新", checked: false }
      ]
    };
  },
  onLoad(options) {
    this.type = options.type || "mySocialCard";
    this.setTitle();
  },
  methods: {
    setTitle() {
      const titles = {
        mySocialCard: "我的社保卡",
        socialCardBankAccount: "社保卡银行账户代绑定",
        personalPension: "个人养老金",
        orderManagement: "订单管理",
        exclusiveService: "亲情服务",
        messageCenter: "消息中心",
        integralMall: "积分商城",
        helpCenter: "帮助中心",
        privacyPolicy: "隐私政策",
        settings: "设置",
        bankCardManagement: "银行卡管理"
      };
      this.title = titles[this.type] || "详情";
    },
    goToBindPage() {
      this.type = "socialCardBankAccount";
      this.socialCardStatus = "待绑定";
    },
    toggleSetting(index) {
      this.settings[index].checked = !this.settings[index].checked;
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($data.title),
    b: $data.type === "socialCardBankAccount"
  }, $data.type === "socialCardBankAccount" ? {
    c: common_vendor.t($data.socialCardStatus),
    d: common_vendor.o((...args) => $options.goToBindPage && $options.goToBindPage(...args))
  } : {}, {
    e: $data.type === "mySocialCard"
  }, $data.type === "mySocialCard" ? {
    f: common_vendor.f($data.cards, (card, index, i0) => {
      return {
        a: card.image,
        b: common_vendor.t(card.name),
        c: common_vendor.t(card.number),
        d: index
      };
    })
  } : {}, {
    g: $data.type === "personalPension"
  }, $data.type === "personalPension" ? {
    h: $data.pensionCards[0].image,
    i: common_vendor.t($data.pensionCards[0].name),
    j: common_vendor.t($data.pensionCards[0].number)
  } : {}, {
    k: $data.type === "bankCardManagement"
  }, $data.type === "bankCardManagement" ? {} : {}, {
    l: $data.type === "orderManagement"
  }, $data.type === "orderManagement" ? {} : {}, {
    m: $data.type === "exclusiveService"
  }, $data.type === "exclusiveService" ? {} : {}, {
    n: $data.type === "messageCenter"
  }, $data.type === "messageCenter" ? {
    o: common_vendor.f($data.messages, (msg, index, i0) => {
      return {
        a: common_vendor.t(msg.title),
        b: common_vendor.t(msg.time),
        c: index
      };
    })
  } : {}, {
    p: $data.type === "integralMall"
  }, $data.type === "integralMall" ? {
    q: common_vendor.t($data.points)
  } : {}, {
    r: $data.type === "helpCenter"
  }, $data.type === "helpCenter" ? {} : {}, {
    s: $data.type === "settings"
  }, $data.type === "settings" ? {
    t: common_vendor.f($data.settings, (setting, index, i0) => {
      return {
        a: common_vendor.t(setting.name),
        b: setting.checked,
        c: common_vendor.o(($event) => $options.toggleSetting(index), index),
        d: index
      };
    })
  } : {}, {
    v: $data.type === "privacyPolicy"
  }, $data.type === "privacyPolicy" ? {
    w: common_vendor.t($data.privacyText)
  } : {}, {
    x: !$data.type
  }, !$data.type ? {} : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-8121b1b6"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/profile/proDetails/proDetails.js.map
