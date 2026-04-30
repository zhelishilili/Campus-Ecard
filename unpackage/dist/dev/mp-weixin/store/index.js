"use strict";
const common_vendor = require("../common/vendor.js");
const store = common_vendor.createStore({
  state: {
    isLogin: false,
    userInfo: null
  },
  mutations: {
    SET_LOGIN(state, payload) {
      state.isLogin = payload;
    }
  },
  actions: {
    login({ commit }, userInfo) {
      commit("SET_LOGIN", true);
    }
  }
});
exports.store = store;
//# sourceMappingURL=../../.sourcemap/mp-weixin/store/index.js.map
