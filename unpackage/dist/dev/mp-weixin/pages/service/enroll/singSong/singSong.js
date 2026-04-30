"use strict";
const common_vendor = require("../../../../common/vendor.js");
const common_assets = require("../../../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      isRegisterede: false
      // 是否已报名
    };
  },
  onLoad() {
    const registered = common_vendor.index.getStorageSync("isRegisterede");
    this.isRegisterede = Boolean(registered);
  },
  methods: {
    goBack() {
      common_vendor.index.navigateBack();
    },
    goToRegister() {
      common_vendor.index.navigateTo({
        url: "/pages/register/register"
      });
    },
    // ✅ 新增：报名逻辑
    registerNow() {
      if (this.isRegisterede) {
        common_vendor.index.showToast({
          title: "您已报过名",
          icon: "none"
        });
        return;
      }
      common_vendor.index.__f__("log", "at pages/service/enroll/singSong/singSong.vue:139", "开始报名");
      this.isRegisterede = true;
      common_vendor.index.setStorageSync("isRegisterede", true);
      common_vendor.index.__f__("log", "at pages/service/enroll/singSong/singSong.vue:142", "已设置 isRegisterede = true");
      common_vendor.index.showToast({
        title: "报名成功",
        icon: "success"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$3,
    b: common_vendor.o((...args) => $options.goBack && $options.goBack(...args)),
    c: common_vendor.t($data.isRegisterede ? "已报名" : "报名"),
    d: $data.isRegisterede ? 1 : "",
    e: common_vendor.o((...args) => $options.registerNow && $options.registerNow(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/pages/service/enroll/singSong/singSong.js.map
