"use strict";
const common_vendor = require("../../../common/vendor.js");
const common_assets = require("../../../common/assets.js");
const _sfc_main = {
  __name: "TQRCode",
  setup(__props) {
    const showFullNumber = common_vendor.ref(false);
    const countdown = common_vendor.ref(60);
    const barcodeOpacity = common_vendor.ref(1);
    const qrcodeOpacity = common_vendor.ref(1);
    const insuranceLocation = common_vendor.ref("保定市");
    let timer = null;
    const toggleCardNumber = () => {
      showFullNumber.value = !showFullNumber.value;
    };
    const refreshCode = () => {
      countdown.value = 60;
      if (timer) {
        clearInterval(timer);
      }
      barcodeOpacity.value = 0;
      qrcodeOpacity.value = 0;
      setTimeout(() => {
        barcodeOpacity.value = 1;
        qrcodeOpacity.value = 1;
      }, 500);
      timer = setInterval(() => {
        countdown.value--;
        if (countdown.value <= 0) {
          clearInterval(timer);
          refreshCode();
        }
      }, 1e3);
    };
    common_vendor.onMounted(() => {
      refreshCode();
    });
    common_vendor.onUnmounted(() => {
      if (timer) {
        clearInterval(timer);
      }
    });
    return (_ctx, _cache) => {
      return {
        a: common_assets._imports_0$2,
        b: common_assets._imports_1$1,
        c: barcodeOpacity.value,
        d: common_vendor.o(refreshCode),
        e: common_vendor.t(showFullNumber.value ? "920012345678901234" : "9200 ***** 查看数字"),
        f: common_vendor.o(toggleCardNumber),
        g: common_assets._imports_2$1,
        h: qrcodeOpacity.value,
        i: common_vendor.o(refreshCode),
        j: common_vendor.t(countdown.value),
        k: common_vendor.o(refreshCode),
        l: common_vendor.t(insuranceLocation.value)
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-cc06812d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/index/TQRCode/TQRCode.js.map
