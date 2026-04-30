"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      isLogin: false,
      // 初始为未登录状态
      swiperList: [
        {
          src: "/static/images/swiper1.png"
        },
        {
          src: "/static/images/swiper1.png"
        }
      ]
    };
  },
  onLoad() {
    const systemInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight;
    this.checkLoginStatus();
  },
  onShow() {
    this.checkLoginStatus();
  },
  methods: {
    // 检查登录状态
    checkLoginStatus() {
      try {
        const loginStatus = common_vendor.index.getStorageSync("isLogin");
        if (loginStatus) {
          this.isLogin = true;
        } else {
          this.isLogin = false;
        }
      } catch (e) {
        common_vendor.index.__f__("error", "at pages/index/index.vue:117", "获取登录状态失败:", e);
        this.isLogin = false;
      }
    },
    // 统一处理功能点击
    handleFunction(type) {
      if (!this.isLogin) {
        this.goToLogin();
        return;
      }
      switch (type) {
        case "scanCode":
          this.scanCode();
          break;
        case "goToQRCode":
          this.goToQRCode();
          break;
        case "register":
          this.goToPage("register");
          break;
        case "checkin":
          this.goToPage("checkin");
          break;
        case "schedule":
          this.goToPage("schedule");
          break;
        case "dining":
          this.goToPage("dining");
          break;
        case "carousel":
          common_vendor.index.__f__("log", "at pages/index/index.vue:150", "点击了轮播图");
          break;
      }
    },
    scanCode() {
      common_vendor.index.scanCode({
        success(res) {
          common_vendor.index.__f__("log", "at pages/index/index.vue:160", "Scan result:", res);
        }
      });
    },
    goToQRCode() {
      common_vendor.index.navigateTo({
        url: "/pages/index/TQRCode/TQRCode"
      });
    },
    goToLogin() {
      common_vendor.index.navigateTo({
        url: "/pages/index/userLogin/userLogin"
      });
    },
    goToPage(page) {
      let url = "";
      switch (page) {
        case "register":
          url = "/pages/service/enroll/enroll";
          break;
        case "checkin":
          url = "/pages/service/sign-in/sign-in";
          break;
        case "schedule":
          url = "/pages/service/timetable/timetable";
          break;
        case "dining":
          url = "/pages/service/dining/dining";
          break;
        default:
          url = "";
          break;
      }
      if (url) {
        common_vendor.index.navigateTo({
          url
        });
      }
    },
    onSwiperChange(e) {
      const current = e.detail.current;
      common_vendor.index.__f__("log", "at pages/index/index.vue:205", `当前轮播图索引: ${current}`);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: !$data.isLogin
  }, !$data.isLogin ? {
    b: common_assets._imports_0,
    c: common_vendor.o((...args) => $options.goToLogin && $options.goToLogin(...args))
  } : {
    d: common_assets._imports_1
  }, {
    e: common_assets._imports_2,
    f: common_vendor.o(($event) => $options.handleFunction("scanCode")),
    g: common_assets._imports_3,
    h: common_vendor.o(($event) => $options.handleFunction("goToQRCode")),
    i: common_assets._imports_4,
    j: common_vendor.o(($event) => $options.handleFunction("register")),
    k: common_assets._imports_5,
    l: common_vendor.o(($event) => $options.handleFunction("checkin")),
    m: common_assets._imports_6,
    n: common_vendor.o(($event) => $options.handleFunction("schedule")),
    o: common_assets._imports_7,
    p: common_vendor.o(($event) => $options.handleFunction("dining")),
    q: common_vendor.f($data.swiperList, (item, index, i0) => {
      return {
        a: item.src,
        b: index
      };
    }),
    r: common_vendor.o((...args) => $options.onSwiperChange && $options.onSwiperChange(...args)),
    s: common_vendor.o(($event) => $options.handleFunction("carousel"))
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
