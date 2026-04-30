"use strict";
const common_vendor = require("./common/vendor.js");
const common_assets = require("./common/assets.js");
const _sfc_main = {
  methods: {
    // 根据页面标识跳转
    goToPage(page) {
      let url = "";
      switch (page) {
        case "daoPeo":
          url = "/pages/service/sign-in/daoPeo/daoPeo";
          break;
        case "daoCard":
          url = "/pages/service/sign-in/daoCard/daoCard";
          break;
        case "daoSing":
          url = "/pages/service/sign-in/daoSing/daoSing";
          break;
        default:
          common_vendor.index.showToast({
            title: "页面不存在",
            icon: "none"
          });
          return;
      }
      common_vendor.index.navigateTo({
        url
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$4,
    b: common_vendor.o(($event) => $options.goToPage("daoPeo")),
    c: common_assets._imports_1$3,
    d: common_vendor.o(($event) => $options.goToPage("daoCard")),
    e: common_assets._imports_2$3,
    f: common_vendor.o(($event) => $options.goToPage("daoSing"))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
exports.MiniProgramPage = MiniProgramPage;
//# sourceMappingURL=../.sourcemap/mp-weixin/sign-in.js.map
