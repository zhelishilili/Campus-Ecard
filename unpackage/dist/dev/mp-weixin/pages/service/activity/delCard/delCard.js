"use strict";
const common_vendor = require("../../../../common/vendor.js");
const common_assets = require("../../../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      // 模拟活动ID或相关信息
      activityId: 12344
    };
  },
  methods: {
    goBack() {
      common_vendor.index.navigateBack();
    },
    // 删除活动的逻辑
    deleteActivity() {
      common_vendor.index.showModal({
        title: "删除活动",
        content: "确认要删除这个活动吗？此操作不可恢复。",
        success: (res) => {
          if (res.confirm) {
            common_vendor.index.showToast({
              title: "活动已删除",
              icon: "success"
            });
            setTimeout(() => {
              common_vendor.index.navigateBack({
                delta: 1
                // 返回上一页面
              });
            }, 1500);
          }
        }
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$3,
    b: common_vendor.o((...args) => $options.goBack && $options.goBack(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-be36048f"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/pages/service/activity/delCard/delCard.js.map
