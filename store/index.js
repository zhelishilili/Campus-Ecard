import { createStore } from 'vuex'

export default createStore({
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
      commit('SET_LOGIN', true);
    }
  }
});