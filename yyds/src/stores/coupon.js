import { defineStore } from 'pinia';
import { showToast } from 'vant';

const COUPON_PREFIX = 'elm_coupon_';

const defaultCoupons = [
  { id: 1, name: '首单立减红包', desc: '全场通用，订单满15元可用', amount: 5, minOrder: 15, expire: '2026-12-31', used: false },
  { id: 2, name: '会员专享红包', desc: '会员日专属，满30元可用', amount: 8, minOrder: 30, expire: '2026-12-31', used: false },
  { id: 3, name: '夏日清凉红包', desc: '饮品专用，满20元可用', amount: 3, minOrder: 20, expire: '2026-08-31', used: false }
];

function getCouponKey() {
  try {
    const user = JSON.parse(localStorage.getItem('user'));
    const userId = user?.userId || 'guest';
    return COUPON_PREFIX + userId;
  } catch { return COUPON_PREFIX + 'guest'; }
}

function loadCoupons() {
  try {
    const saved = JSON.parse(localStorage.getItem(getCouponKey()));
    if (saved && Array.isArray(saved)) return saved;
  } catch {}
  return defaultCoupons;
}

function saveCoupons(list) {
  localStorage.setItem(getCouponKey(), JSON.stringify(list));
}

export const useCouponStore = defineStore('coupon', {
  state: () => ({
    list: loadCoupons(),
    selectedId: null
  }),
  getters: {
    available: (state) => state.list.filter((c) => !c.used),
    selected: (state) => state.list.find((c) => c.id === state.selectedId) || null,
    discountAmount: (state) => {
      const c = state.list.find((item) => item.id === state.selectedId);
      return c ? c.amount : 0;
    }
  },
  actions: {
    select(id) {
      this.selectedId = id;
    },
    use(id) {
      const idx = this.list.findIndex((c) => c.id === id);
      if (idx >= 0) {
        this.list[idx] = { ...this.list[idx], used: true };
      }
      this.selectedId = null;
      saveCoupons(this.list);
      showToast('红包已使用');
    },
    reset() {
      this.selectedId = null;
    },
    switchUser() {
      this.list = loadCoupons();
      this.selectedId = null;
    }
  }
});
