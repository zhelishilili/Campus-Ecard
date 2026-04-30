"use strict";
const common_vendor = require("../../../../common/vendor.js");
const common_assets = require("../../../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      isRegistered: false
    };
  },
  onLoad() {
    const registered = common_vendor.index.getStorageSync("isRegistered");
    this.isRegistered = !!registered;
  },
  methods: {
    goBack() {
      common_vendor.index.navigateBack();
    },
    registerNow() {
      common_vendor.index.__f__("log", "at pages/service/enroll/cardId/cardId.vue:202", "按钮被点击", this.isRegistered);
      const newValue = !this.isRegistered;
      this.isRegistered = newValue;
      common_vendor.index.setStorageSync("isRegistered", newValue);
      common_vendor.index.showToast({
        title: newValue ? "报名成功" : "已取消报名",
        icon: newValue ? "success" : "none"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$3,
    b: common_vendor.o((...args) => $options.goBack && $options.goBack(...args)),
    c: common_vendor.t($data.isRegistered ? "已报名" : "报名"),
    d: $data.isRegistered ? 1 : "",
    e: common_vendor.o((...args) => $options.registerNow && $options.registerNow(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/pages/service/enroll/cardId/cardId.js.map
