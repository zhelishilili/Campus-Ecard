"use strict";
const common_vendor = require("../../../common/vendor.js");
const common_assets = require("../../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      scrollTop: 0,
      // 滚动位置
      message: ""
      // 输入的消息
    };
  },
  methods: {
    onInput(event) {
      this.message = event.detail.value;
    },
    onSend() {
      if (this.message.trim()) {
        common_vendor.index.__f__("log", "at pages/message/syMes4/syMes4.vue:52", "发送消息：", this.message);
        this.message = "";
        this.scrollToBottom();
      }
    },
    scrollToBottom() {
      this.scrollTop = 99999;
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_1$2,
    b: common_assets._imports_1$2,
    c: $data.scrollTop,
    d: common_vendor.o((...args) => $options.onInput && $options.onInput(...args)),
    e: common_vendor.o((...args) => $options.onSend && $options.onSend(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/message/syMes4/syMes4.js.map
