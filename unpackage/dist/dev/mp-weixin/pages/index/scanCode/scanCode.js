"use strict";
const common_vendor = require("../../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      isFlashOn: false,
      scanLineTop: 0,
      scanAnimation: null,
      showResultModal: false,
      scanResult: {
        data: "",
        type: "",
        time: ""
      },
      cameraContext: null
    };
  },
  onLoad() {
    this.startScan();
  },
  onUnload() {
    this.stopScanAnimation();
    if (this.cameraContext) {
      this.cameraContext.stopRecord();
    }
  },
  methods: {
    // 开始扫描
    startScan() {
      this.checkCameraPermission();
      this.startScanAnimation();
    },
    // 检查相机权限
    checkCameraPermission() {
      common_vendor.index.authorize({
        scope: "scope.camera",
        success: () => {
          this.initCamera();
        },
        fail: () => {
          this.showPermissionModal();
        }
      });
    },
    // 显示权限请求弹窗
    showPermissionModal() {
      common_vendor.index.showModal({
        title: "需要相机权限",
        content: "扫一扫功能需要访问您的相机，请允许相机权限",
        confirmText: "去设置",
        cancelText: "取消",
        success: (res) => {
          if (res.confirm) {
            common_vendor.index.openSetting({
              success: (settingRes) => {
                if (settingRes.authSetting["scope.camera"]) {
                  this.initCamera();
                }
              }
            });
          } else {
            this.goBack();
          }
        }
      });
    },
    // 初始化相机
    initCamera() {
      common_vendor.index.__f__("log", "at pages/index/scanCode/scanCode.vue:151", "相机初始化完成");
    },
    // 开始扫描线动画
    startScanAnimation() {
      this.stopScanAnimation();
      this.scanAnimation = setInterval(() => {
        this.scanLineTop += 2;
        if (this.scanLineTop > 300) {
          this.scanLineTop = 0;
        }
      }, 20);
    },
    // 停止扫描动画
    stopScanAnimation() {
      if (this.scanAnimation) {
        clearInterval(this.scanAnimation);
        this.scanAnimation = null;
      }
    },
    // 执行扫码
    performScan() {
      common_vendor.index.scanCode({
        onlyFromCamera: true,
        scanType: ["qrCode", "barCode", "datamatrix", "pdf417"],
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/index/scanCode/scanCode.vue:180", "扫码结果:", res);
          this.handleScanResult(res.result);
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/index/scanCode/scanCode.vue:184", "扫码失败:", err);
          this.handleScanError(err);
        }
      });
    },
    // 处理扫描结果
    handleScanResult(result) {
      this.scanResult = {
        data: result,
        type: this.getResultType(result),
        time: (/* @__PURE__ */ new Date()).toLocaleString()
      };
      if (this.isSocialSecurityCard(result)) {
        this.saveCardInfo(result);
        this.navigateToQRCode();
      } else {
        this.showResultModal = true;
      }
    },
    // 处理扫描错误
    handleScanError(err) {
      let errorMsg = "扫描失败，请重试";
      if (err.errMsg.includes("cancel")) {
        errorMsg = "扫描已取消";
      } else if (err.errMsg.includes("auth")) {
        errorMsg = "相机权限被拒绝";
      }
      common_vendor.index.showToast({
        title: errorMsg,
        icon: "none",
        duration: 2e3
      });
    },
    // 判断是否为社保卡
    isSocialSecurityCard(result) {
      const cardPatterns = [
        /SOCIAL_SECURITY/i,
        /社保卡/i,
        /SS\d+/i,
        /^\d{18,20}$/,
        /CARD_NO/i,
        /社会保障卡/i,
        /医保卡/i,
        /健康卡/i
      ];
      return cardPatterns.some((pattern) => pattern.test(result));
    },
    // 获取结果类型
    getResultType(result) {
      if (this.isSocialSecurityCard(result))
        return "社保卡";
      if (result.startsWith("http"))
        return "网页链接";
      if (result.startsWith("WIFI:"))
        return "WiFi连接";
      if (/^\d{13,18}$/.test(result))
        return "商品条码";
      return "文本";
    },
    // 保存社保卡信息
    saveCardInfo(cardData) {
      try {
        const cardInfo = this.parseCardData(cardData);
        common_vendor.index.setStorageSync("currentCardInfo", cardInfo);
        common_vendor.index.setStorageSync("lastScanTime", (/* @__PURE__ */ new Date()).getTime());
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/scanCode/scanCode.vue:256", "保存社保卡信息失败:", error);
      }
    },
    // 解析社保卡数据
    parseCardData(data) {
      const parts = data.split("|");
      return {
        rawData: data,
        type: "社保卡",
        name: parts[1] || "未知",
        cardNumber: parts[2] || "",
        expiryDate: parts[3] || "",
        scanTime: (/* @__PURE__ */ new Date()).toLocaleString()
      };
    },
    // 跳转到二维码界面
    navigateToQRCode() {
      common_vendor.index.showToast({
        title: "社保卡识别成功",
        icon: "success",
        duration: 1e3,
        success: () => {
          setTimeout(() => {
            common_vendor.index.navigateTo({
              url: "/pages/index/TQRCode/TQRCode"
            });
          }, 800);
        }
      });
    },
    // 确认扫描结果
    confirmScanResult() {
      this.closeResultModal();
      common_vendor.index.showToast({
        title: "二维码已处理",
        icon: "success"
      });
    },
    // 从相册选择图片
    chooseImage() {
      common_vendor.index.chooseImage({
        count: 1,
        sizeType: ["original"],
        sourceType: ["album"],
        success: (res) => {
          common_vendor.index.showToast({
            title: "已选择图片",
            icon: "success"
          });
        }
      });
    },
    // 切换闪光灯
    toggleFlash() {
      this.isFlashOn = !this.isFlashOn;
      common_vendor.index.showToast({
        title: this.isFlashOn ? "闪光灯已开启" : "闪光灯已关闭",
        icon: "none"
      });
    },
    // 重新扫描
    restartScan() {
      this.performScan();
    },
    // 关闭结果弹窗
    closeResultModal() {
      this.showResultModal = false;
      setTimeout(() => {
        this.startScanAnimation();
      }, 500);
    },
    // 返回上一页
    goBack() {
      common_vendor.index.navigateBack();
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o((...args) => $options.goBack && $options.goBack(...args)),
    b: common_vendor.o((...args) => $options.chooseImage && $options.chooseImage(...args)),
    c: $data.scanLineTop + "px",
    d: common_vendor.t($data.isFlashOn ? "💡" : "🔦"),
    e: $data.isFlashOn ? 1 : "",
    f: common_vendor.t($data.isFlashOn ? "关闭闪光灯" : "打开闪光灯"),
    g: common_vendor.o((...args) => $options.toggleFlash && $options.toggleFlash(...args)),
    h: common_vendor.o((...args) => $options.restartScan && $options.restartScan(...args)),
    i: $data.showResultModal
  }, $data.showResultModal ? common_vendor.e({
    j: common_vendor.o((...args) => $options.closeResultModal && $options.closeResultModal(...args)),
    k: common_vendor.o((...args) => $options.closeResultModal && $options.closeResultModal(...args)),
    l: $data.scanResult.type
  }, $data.scanResult.type ? {
    m: common_vendor.t($data.scanResult.type)
  } : {}, {
    n: common_vendor.t($data.scanResult.data),
    o: common_vendor.t($data.scanResult.time),
    p: common_vendor.o((...args) => $options.closeResultModal && $options.closeResultModal(...args)),
    q: common_vendor.o((...args) => $options.confirmScanResult && $options.confirmScanResult(...args))
  }) : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-10a2632b"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/index/scanCode/scanCode.js.map
