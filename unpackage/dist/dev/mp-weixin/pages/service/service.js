"use strict";
const common_vendor = require("../../common/vendor.js");
const Activity = () => "./activity/activity2.js";
const Dining = () => "./dining/dining2.js";
const Enroll = () => "./enroll/enroll2.js";
const SignIn = () => "./sign-in/sign-in2.js";
const Timetable = () => "./timetable/timetable2.js";
const _sfc_main = {
  components: {
    Activity,
    Dining,
    Enroll,
    SignIn,
    Timetable
  },
  data() {
    return {
      tabs: ["报名", "签到", "活动", "用餐", "课表"],
      currentTab: 0,
      // 默认选中第一个副标题
      enrollData: []
      // 报名数据
    };
  },
  methods: {
    switchTab(index) {
      this.currentTab = index;
    },
    // 获取报名数据
    async fetchEnrollData() {
      try {
        const res = await common_vendor.index.request({
          // url: 'https://your-api.com/enroll-list', // 替换为你的接口地址
          method: "GET"
        });
        if (res.statusCode === 200) {
          this.enrollData = res.data;
        } else {
          common_vendor.index.__f__("error", "at pages/service/service.vue:71", "获取报名数据失败", res);
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/service/service.vue:74", "请求异常", error);
      }
    }
  },
  mounted() {
    this.fetchEnrollData();
  }
};
if (!Array) {
  const _component_Enroll = common_vendor.resolveComponent("Enroll");
  const _component_SignIn = common_vendor.resolveComponent("SignIn");
  const _component_Activity = common_vendor.resolveComponent("Activity");
  const _component_Dining = common_vendor.resolveComponent("Dining");
  const _component_Timetable = common_vendor.resolveComponent("Timetable");
  (_component_Enroll + _component_SignIn + _component_Activity + _component_Dining + _component_Timetable)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.f($data.tabs, (tab, index, i0) => {
      return {
        a: common_vendor.t(tab),
        b: index,
        c: common_vendor.n($data.currentTab === index ? "active" : ""),
        d: common_vendor.o(($event) => $options.switchTab(index), index)
      };
    }),
    b: $data.currentTab === 0
  }, $data.currentTab === 0 ? {
    c: common_vendor.p({
      eventList: $data.enrollData
    })
  } : {}, {
    d: $data.currentTab === 1
  }, $data.currentTab === 1 ? {} : {}, {
    e: $data.currentTab === 2
  }, $data.currentTab === 2 ? {} : {}, {
    f: $data.currentTab === 3
  }, $data.currentTab === 3 ? {} : {}, {
    g: $data.currentTab === 4
  }, $data.currentTab === 4 ? {} : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/service/service.js.map
