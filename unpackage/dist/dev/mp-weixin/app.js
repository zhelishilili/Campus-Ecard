"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
const store_index = require("./store/index.js");
if (!Math) {
  "./pages/index/index.js";
  "./pages/service/service.js";
  "./pages/message/message.js";
  "./pages/profile/profile.js";
  "./pages/service/enroll/enroll.js";
  "./pages/service/sign-in/sign-in.js";
  "./pages/service/activity/activity.js";
  "./pages/service/timetable/timetable.js";
  "./pages/service/dining/dining.js";
  "./pages/index/userLogin/userLogin.js";
  "./pages/index/scanCode/scanCode.js";
  "./pages/index/TQRCode/TQRCode.js";
  "./pages/service/enroll/cardId/cardId.js";
  "./pages/service/enroll/peo/peo.js";
  "./pages/service/enroll/singSong/singSong.js";
  "./pages/service/activity/newAct/newAct.js";
  "./pages/message/syMes1/syMes1.js";
  "./pages/message/syMes2/syMes2.js";
  "./pages/message/syMes3/syMes3.js";
  "./pages/message/syMes4/syMes4.js";
  "./pages/profile/proDetails/proDetails.js";
  "./pages/service/sign-in/daoCard/daoCard.js";
  "./pages/service/sign-in/daoSing/daoSing.js";
  "./pages/service/sign-in/daoPeo/daoPeo.js";
  "./pages/service/activity/delPeo/delPeo.js";
  "./pages/service/activity/delCard/delCard.js";
  "./pages/service/activity/delSing/delSing.js";
}
const _sfc_main = {
  async onLaunch() {
    await this.$store.dispatch("getUnread");
    this.setRedDot();
  },
  methods: {
    setRedDot() {
      const unread = this.$store.state.unread;
      if (unread > 0) {
        common_vendor.index.showTabBarRedDot({ index: 2 });
      } else {
        common_vendor.index.hideTabBarRedDot({ index: 2 });
      }
    }
  }
};
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  app.use(store_index.store);
  return { app };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
