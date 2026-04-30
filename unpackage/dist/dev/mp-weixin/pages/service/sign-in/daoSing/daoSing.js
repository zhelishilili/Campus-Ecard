"use strict";
const common_vendor = require("../../../../common/vendor.js");
const common_assets = require("../../../../common/assets.js");
const _sfc_main = {
  methods: {
    goBack() {
      common_vendor.index.navigateBack();
    },
    scanCode() {
      common_vendor.index.scanCode({
        onlyFromCamera: true,
        // 只允许相机
        scanType: ["qrCode"],
        // 只扫二维码，可追加 'barCode'
        success(res) {
          common_vendor.index.__f__("log", "at pages/service/sign-in/daoSing/daoSing.vue:120", "扫码结果：", res.result);
        },
        fail(err) {
          if (err.errMsg !== "scanCode:fail cancel") {
            common_vendor.index.showToast({
              title: "扫码失败",
              icon: "none"
            });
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
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/pages/service/sign-in/daoSing/daoSing.js.map
