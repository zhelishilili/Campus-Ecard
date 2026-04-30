"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      navigationBarHeight: 0,
      isLogin: false,
      // 初始为未登录
      showLoginModal: false
      // 控制弹窗显示
    };
  },
  onLoad() {
    const systemInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight;
    const menuButtonInfo = common_vendor.index.getMenuButtonBoundingClientRect();
    this.navigationBarHeight = menuButtonInfo.height;
    this.checkLoginStatus();
  },
  methods: {
    checkLoginStatus() {
      try {
        const loginStatus = common_vendor.index.getStorageSync("isLogin");
        this.isLogin = !!loginStatus;
      } catch (e) {
        common_vendor.index.__f__("error", "at pages/profile/profile.vue:129", "获取登录状态失败:", e);
        this.isLogin = false;
      }
    },
    // 点击头像或“未登录”跳转登录
    goToLoginIfNotLogin() {
      if (!this.isLogin) {
        common_vendor.index.navigateTo({
          url: "/pages/index/userLogin/userLogin"
        });
      }
    },
    // 统一处理功能项点击
    handleItemClick(type) {
      if (!this.isLogin) {
        this.showLoginModal = true;
        return;
      }
      if (type === "qrcode") {
        common_vendor.index.navigateTo({
          url: "/pages/index/TQRCode/TQRCode"
        });
      } else {
        common_vendor.index.navigateTo({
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
      common_vendor.index.removeStorageSync("isLogin");
      this.isLogin = false;
      common_vendor.index.removeStorageSync("isRegistered");
      common_vendor.index.showToast({
        title: "已退出",
        icon: "none"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.isLogin ? "/static/images/图片 1@1x (2).png" : "/static/images/wei.png",
    b: common_vendor.t($data.isLogin ? "王 *" : "未登录"),
    c: common_vendor.o((...args) => $options.goToLoginIfNotLogin && $options.goToLoginIfNotLogin(...args)),
    d: common_assets._imports_0$1,
    e: common_vendor.o(($event) => $options.handleItemClick("qrcode")),
    f: $data.isLogin
  }, $data.isLogin ? {} : {}, {
    g: common_vendor.o(($event) => $options.handleItemClick("mySocialCard")),
    h: $data.isLogin
  }, $data.isLogin ? {} : {}, {
    i: common_vendor.o(($event) => $options.handleItemClick("socialCardBankAccount")),
    j: common_vendor.o(($event) => $options.handleItemClick("personalPension")),
    k: common_vendor.o(($event) => $options.handleItemClick("bankCardManagement")),
    l: common_vendor.o(($event) => $options.handleItemClick("orderManagement")),
    m: common_vendor.o(($event) => $options.handleItemClick("exclusiveService")),
    n: $data.isLogin
  }, $data.isLogin ? {} : {}, {
    o: common_vendor.o(($event) => $options.handleItemClick("messageCenter")),
    p: common_vendor.o(($event) => $options.handleItemClick("integralMall")),
    q: common_vendor.o(($event) => $options.handleItemClick("helpCenter")),
    r: common_vendor.o(($event) => $options.handleItemClick("privacyPolicy")),
    s: common_vendor.o(($event) => $options.handleItemClick("settings")),
    t: $data.isLogin
  }, $data.isLogin ? {
    v: common_vendor.o((...args) => $options.logout && $options.logout(...args))
  } : {}, {
    w: $data.showLoginModal
  }, $data.showLoginModal ? {
    x: common_vendor.o((...args) => $options.closeModal && $options.closeModal(...args)),
    y: common_vendor.o(() => {
    }),
    z: common_vendor.o((...args) => $options.closeModal && $options.closeModal(...args))
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-dd383ca2"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/profile/profile.js.map
