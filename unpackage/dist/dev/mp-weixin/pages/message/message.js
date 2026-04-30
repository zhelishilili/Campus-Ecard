"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      currentTab: "messages",
      messages: [
        {
          avatar: "/static/images/icons/群组 13 Copy 6 ctX22uT Copy 1@1x.png",
          title: "来自系统的消息",
          description: "系统消息",
          time: "1分钟前",
          unreadCount: 3
        },
        {
          avatar: "/static/images/icons/图片 2 Copy sjQ0MzG Copy 1@1x.png",
          title: "一卡通应用创新大赛",
          description: "我的审核通过了",
          time: "5分钟前",
          unreadCount: 6
        },
        {
          avatar: "/static/images/icons/图片 2 Copy 2 u0dHHXt Copy 1@1x.png",
          title: "子非鱼",
          description: "你参赛了吗",
          time: "5分钟前",
          unreadCount: 2
        }
      ],
      notifications: [{
        icon: "/static/images/icons/群组 13 Copy 6 ctX22uT Copy 1@1x.png",
        title: "系统通知",
        description: "重要通知",
        time: "10分钟前",
        unreadCount: 1
      }]
    };
  },
  methods: {
    switchTab(tab) {
      this.currentTab = tab;
    },
    goToMessageDetail(message, index) {
      this.messages[index].unreadCount = 0;
      let targetPage;
      switch (index) {
        case 0:
          targetPage = "/pages/message/syMes1/syMes1";
          break;
        case 1:
          targetPage = "/pages/message/syMes2/syMes2";
          break;
        case 2:
          targetPage = "/pages/message/syMes3/syMes3";
          break;
        default:
          targetPage = "/pages/message/syMes4/syMes4";
      }
      common_vendor.index.navigateTo({
        url: targetPage
      });
    },
    goToNotificationDetail(notification, index) {
      this.notifications[index].unreadCount = 0;
      common_vendor.index.navigateTo({
        url: "/pages/message/syMes4/syMes4"
      });
    }
  },
  onShow() {
    if (this.$store.state.unread > 0) {
      this.$store.dispatch("readAll");
      common_vendor.index.hideTabBarRedDot({
        index: 2
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.n({
      active: $data.currentTab === "messages"
    }),
    b: common_vendor.o(($event) => $options.switchTab("messages")),
    c: common_vendor.n({
      active: $data.currentTab === "notifications"
    }),
    d: common_vendor.o(($event) => $options.switchTab("notifications")),
    e: $data.currentTab === "messages"
  }, $data.currentTab === "messages" ? {
    f: common_vendor.f($data.messages, (item, index, i0) => {
      return common_vendor.e({
        a: item.avatar,
        b: common_vendor.t(item.title),
        c: common_vendor.t(item.description),
        d: common_vendor.t(item.time),
        e: item.unreadCount > 0
      }, item.unreadCount > 0 ? {
        f: common_vendor.t(item.unreadCount)
      } : {}, {
        g: index,
        h: common_vendor.o(($event) => $options.goToMessageDetail(item, index), index)
      });
    })
  } : {}, {
    g: $data.currentTab === "notifications"
  }, $data.currentTab === "notifications" ? {
    h: common_vendor.f($data.notifications, (item, index, i0) => {
      return common_vendor.e({
        a: item.icon,
        b: common_vendor.t(item.title),
        c: common_vendor.t(item.description),
        d: common_vendor.t(item.time),
        e: item.unreadCount > 0
      }, item.unreadCount > 0 ? {
        f: common_vendor.t(item.unreadCount)
      } : {}, {
        g: index,
        h: common_vendor.o(($event) => $options.goToNotificationDetail(item, index), index)
      });
    })
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-4c1b26cf"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/message/message.js.map
