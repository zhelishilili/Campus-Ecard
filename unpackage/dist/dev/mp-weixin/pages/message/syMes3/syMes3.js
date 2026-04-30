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
        common_vendor.index.__f__("log", "at pages/message/syMes3/syMes3.vue:55", "发送消息：", this.message);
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
    a: common_assets._imports_2$2,
    b: common_assets._imports_2$2,
    c: common_assets._imports_2$2,
    d: $data.scrollTop,
    e: common_vendor.o((...args) => $options.onInput && $options.onInput(...args)),
    f: common_vendor.o((...args) => $options.onSend && $options.onSend(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/message/syMes3/syMes3.js.map
