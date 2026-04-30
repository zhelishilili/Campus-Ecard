"use strict";
const common_vendor = require("../../../../common/vendor.js");
const common_assets = require("../../../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      isRegistered: false
      // 是否已报名
    };
  },
  onShow() {
    const hasSignedIn = common_vendor.index.getStorageSync("hasSignedIn");
    if (hasSignedIn) {
      common_vendor.index.showToast({
        title: "签到成功",
        icon: "success"
      });
      common_vendor.index.removeStorageSync("hasSignedIn");
    }
    const registered = common_vendor.index.getStorageSync("isRegistered");
    this.isRegistered = !!registered;
  },
  methods: {
    goBack() {
      common_vendor.index.navigateBack();
    },
    // 调用小程序二维码模块
    scanCode() {
      common_vendor.index.scanCode({
        onlyFromCamera: true,
        scanType: ["qrCode"],
        success: (res) => {
          common_vendor.index.setStorageSync("checkIn", { ok: true, data: res.result });
          common_vendor.index.navigateBack();
        },
        fail: (e) => {
          if (e.errMsg !== "scanCode:fail cancel") {
            common_vendor.index.showToast({ title: "扫码失败", icon: "none" });
          }
        }
      });
    },
    goToQRCodeCheckIn() {
      common_vendor.index.navigateTo({
        url: "/pages/index/TQRCode/TQRCode"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$3,
    b: common_vendor.o((...args) => $options.goBack && $options.goBack(...args)),
    c: common_vendor.o((...args) => $options.scanCode && $options.scanCode(...args)),
    d: common_vendor.o((...args) => $options.goToQRCodeCheckIn && $options.goToQRCodeCheckIn(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-6e7077a4"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/pages/service/sign-in/daoCard/daoCard.js.map
