import { defineStore } from 'pinia';

const FP_PREFIX = 'elm_fp_';

function getFpKey() {
  try {
    const user = JSON.parse(localStorage.getItem('user'));
    const userId = user?.userId || 'guest';
    return FP_PREFIX + userId;
  } catch { return FP_PREFIX + 'guest'; }
}

function loadFootprints() {
  try { return JSON.parse(localStorage.getItem(getFpKey())) || []; } catch { return []; }
}

function saveFootprints(ids) {
  localStorage.setItem(getFpKey(), JSON.stringify(ids));
}

export const useFootprintStore = defineStore('footprint', {
  state: () => ({
    merchantIds: loadFootprints()
  }),
  getters: {
    count: (state) => state.merchantIds.length
  },
  actions: {
    record(merchantId) {
      const id = Number(merchantId);
      const list = this.merchantIds.filter((item) => item !== id);
      list.unshift(id);
      this.merchantIds = list.slice(0, 20);
      saveFootprints(this.merchantIds);
    },
    remove(merchantId) {
      const id = Number(merchantId);
      this.merchantIds = this.merchantIds.filter((item) => item !== id);
      saveFootprints(this.merchantIds);
    },
    clear() {
      this.merchantIds = [];
      saveFootprints([]);
    },
    switchUser() {
      this.merchantIds = loadFootprints();
    }
  }
});
