"use strict";
const common_vendor = require("../../../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      formData: {
        name: "",
        time: "",
        participants: "",
        content: "",
        prize: ""
      }
    };
  },
  methods: {
    submitActivity() {
      if (!this.formData.name) {
        common_vendor.index.showToast({
          title: "请输入活动名称",
          icon: "none"
        });
        return;
      }
      if (!this.formData.time) {
        common_vendor.index.showToast({
          title: "请输入活动时间",
          icon: "none"
        });
        return;
      }
      if (!this.formData.content) {
        common_vendor.index.showToast({
          title: "请输入活动内容",
          icon: "none"
        });
        return;
      }
      const activities = common_vendor.index.getStorageSync("userActivities") || [];
      const newActivity = {
        id: Date.now(),
        ...this.formData,
        createTime: /* @__PURE__ */ new Date(),
        status: "pending"
      };
      activities.unshift(newActivity);
      common_vendor.index.setStorageSync("userActivities", activities);
      common_vendor.index.showToast({
        title: "活动提交成功",
        icon: "success"
      });
      setTimeout(() => {
        common_vendor.index.navigateBack();
      }, 1500);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.formData.name,
    b: common_vendor.o(($event) => $data.formData.name = $event.detail.value),
    c: $data.formData.time,
    d: common_vendor.o(($event) => $data.formData.time = $event.detail.value),
    e: $data.formData.participants,
    f: common_vendor.o(($event) => $data.formData.participants = $event.detail.value),
    g: $data.formData.content,
    h: common_vendor.o(($event) => $data.formData.content = $event.detail.value),
    i: $data.formData.prize,
    j: common_vendor.o(($event) => $data.formData.prize = $event.detail.value),
    k: common_vendor.o((...args) => $options.submitActivity && $options.submitActivity(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/pages/service/activity/newAct/newAct.js.map
