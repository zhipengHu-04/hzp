import { defineStore } from 'pinia';
import { createCaptcha, isCaptchaMatch } from '../utils/captcha';
import { api } from '../api/mock';
import { useCartStore } from './cart';
import { useFavoritesStore } from './favorites';
import { useFootprintStore } from './footprint';
import { useCouponStore } from './coupon';
import { useAddressStore } from './address';

function loadUser() {
  try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
}

function saveUser(user) {
  if (user) localStorage.setItem('user', JSON.stringify(user));
  else localStorage.removeItem('user');
}

function loadToken() {
  return localStorage.getItem('token');
}

function saveToken(token) {
  if (token) localStorage.setItem('token', token);
  else localStorage.removeItem('token');
}

function switchAllStores() {
  try { useCartStore().switchUser(); } catch {}
  try { useFavoritesStore().switchUser(); } catch {}
  try { useFootprintStore().switchUser(); } catch {}
  try { useCouponStore().switchUser(); } catch {}
  try { useAddressStore().switchUser(); } catch {}
}

export const useUserStore = defineStore('user', {
  state: () => ({
    currentUser: loadUser(),
    token: loadToken(),
    captcha: createCaptcha()
  }),
  getters: {
    isLoggedIn: (state) => Boolean(state.token && state.currentUser)
  },
  actions: {
    refreshCaptcha() {
      this.captcha = createCaptcha();
    },
    async login(payload) {
      if (!isCaptchaMatch(payload.captcha, this.captcha)) {
        this.refreshCaptcha();
        throw new Error('验证码错误，请重新输入');
      }
      const result = await api.login(payload);
      this.token = result.token;
      this.currentUser = result.user;
      saveToken(result.token);
      saveUser(result.user);
      this.refreshCaptcha();
      switchAllStores();
    },
    async updateProfile(payload) {
      const updated = await api.updateUser({ ...this.currentUser, ...payload });
      this.currentUser = updated;
      saveUser(updated);
      return updated;
    },
    async register(payload) {
      if (!payload.userId || !payload.userName || !payload.password) {
        throw new Error('请完整填写注册信息');
      }
      if (payload.password !== payload.confirmPassword) {
        throw new Error('两次输入的密码不一致');
      }
      const result = await api.register(payload);
      this.token = result.token;
      this.currentUser = result.user;
      saveToken(result.token);
      saveUser(result.user);
      switchAllStores();
    },
    logout() {
      this.currentUser = null;
      this.token = null;
      saveUser(null);
      saveToken(null);
      this.refreshCaptcha();
    }
  }
});
