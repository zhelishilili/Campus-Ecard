"use strict";
const common_vendor = require("./common/vendor.js");
const common_assets = require("./common/assets.js");
const _sfc_main = {
  data() {
    return {
      activities: {
        activity1: {
          name: "人工智能交流大会",
          status: "notApplied",
          pagePath: "/pages/service/activity/delPeo/delPeo"
        },
        activity2: {
          name: "一卡通创新大赛",
          status: "notApplied",
          pagePath: "/pages/service/activity/delCard/delCard"
        },
        activity3: {
          name: "歌唱比赛",
          status: "expired",
          pagePath: "/pages/service/activity/delSing/delSing"
        }
      }
    };
  },
  methods: {
    // 跳转到新建活动页面
    navigateToNewAct() {
      common_vendor.index.navigateTo({
        url: "/pages/service/activity/newAct/newAct",
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/service/activity/activity.vue:88", "跳转成功");
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/service/activity/activity.vue:91", "跳转失败详情:", err);
          common_vendor.index.showToast({
            title: `跳转失败: ${err.errMsg}`,
            icon: "none",
            duration: 3e3
          });
        }
      });
    },
    navigateToDetail(activityId) {
      const activity = this.activities[activityId];
      if (activity && activity.pagePath) {
        common_vendor.index.navigateTo({
          url: activity.pagePath,
          fail: (err) => {
            common_vendor.index.__f__("error", "at pages/service/activity/activity.vue:108", "活动页面跳转失败:", err);
          }
        });
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$4,
    b: common_vendor.o(($event) => $options.navigateToDetail("activity1")),
    c: common_assets._imports_1$3,
    d: common_vendor.o(($event) => $options.navigateToDetail("activity2")),
    e: common_assets._imports_2$3,
    f: common_vendor.o(($event) => $options.navigateToDetail("activity3")),
    g: common_vendor.o((...args) => $options.navigateToNewAct && $options.navigateToNewAct(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
exports.MiniProgramPage = MiniProgramPage;
//# sourceMappingURL=../.sourcemap/mp-weixin/activity.js.map
