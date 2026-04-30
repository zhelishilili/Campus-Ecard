"use strict";
const common_vendor = require("../../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      tel: "",
      code: "",
      isCounting: false,
      countdown: 60,
      showProtocolModal: false,
      agreeProtocol: false
    };
  },
  methods: {
    getCode() {
      if (!this.tel) {
        common_vendor.index.showToast({ title: "请输入手机号", icon: "none" });
        return;
      }
      if (!/^1[3-9]\d{9}$/.test(this.tel)) {
        common_vendor.index.showToast({ title: "请输入正确的手机号", icon: "none" });
        return;
      }
      this.isCounting = true;
      this.startCountdown();
      common_vendor.index.showToast({ title: "验证码已发送", icon: "success" });
      setTimeout(() => {
        this.code = "888888";
        common_vendor.index.showToast({ title: "验证码已送达", icon: "none", duration: 2e3 });
      }, 1e4);
    },
    startCountdown() {
      this.countdown = 60;
      const timer = setInterval(() => {
        this.countdown--;
        if (this.countdown <= 0) {
          this.isCounting = false;
          clearInterval(timer);
        }
      }, 1e3);
    },
    login() {
      if (!this.agreeProtocol) {
        common_vendor.index.showToast({ title: "请先同意用户协议", icon: "none" });
        return;
      }
      if (!this.tel) {
        common_vendor.index.showToast({ title: "请输入手机号", icon: "none" });
        return;
      }
      if (!this.code) {
        common_vendor.index.showToast({ title: "请输入验证码", icon: "none" });
        return;
      }
      if (this.code === "888888") {
        common_vendor.index.setStorageSync("isLogin", true);
        common_vendor.index.setStorageSync("userTel", this.tel);
        common_vendor.index.setStorageSync("token", "fake-token");
        common_vendor.index.setStorageSync("hasAgreedProtocol", true);
        common_vendor.index.showToast({
          title: "登录成功",
          icon: "success",
          duration: 500
        });
        setTimeout(() => {
          common_vendor.index.reLaunch({
            url: "/pages/index/index"
          });
        }, 50);
      } else {
        common_vendor.index.showToast({
          title: "验证码错误",
          icon: "error",
          duration: 2e3
          // 保持正常显示时间
        });
      }
    },
    toggleAgree() {
      this.agreeProtocol = !this.agreeProtocol;
    },
    showProtocol() {
      this.showProtocolModal = true;
    },
    closeProtocol() {
      this.showProtocolModal = false;
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.tel,
    b: common_vendor.o(($event) => $data.tel = $event.detail.value),
    c: $data.code,
    d: common_vendor.o(($event) => $data.code = $event.detail.value),
    e: common_vendor.t($data.isCounting ? `${$data.countdown}秒` : "获取验证码"),
    f: common_vendor.o((...args) => $options.getCode && $options.getCode(...args)),
    g: $data.isCounting,
    h: $data.isCounting ? 1 : "",
    i: $data.agreeProtocol
  }, $data.agreeProtocol ? {} : {}, {
    j: $data.agreeProtocol ? 1 : "",
    k: common_vendor.o((...args) => $options.showProtocol && $options.showProtocol(...args)),
    l: common_vendor.o((...args) => $options.showProtocol && $options.showProtocol(...args)),
    m: common_vendor.o((...args) => $options.toggleAgree && $options.toggleAgree(...args)),
    n: common_vendor.t($data.agreeProtocol ? "立即登录" : "请先同意协议"),
    o: common_vendor.o((...args) => $options.login && $options.login(...args)),
    p: common_vendor.n({
      disabled: !$data.agreeProtocol
    }),
    q: $data.showProtocolModal
  }, $data.showProtocolModal ? {
    r: common_vendor.o((...args) => $options.closeProtocol && $options.closeProtocol(...args)),
    s: common_vendor.o((...args) => $options.closeProtocol && $options.closeProtocol(...args)),
    t: common_vendor.o((...args) => $options.closeProtocol && $options.closeProtocol(...args))
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-bb238aae"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/index/userLogin/userLogin.js.map
