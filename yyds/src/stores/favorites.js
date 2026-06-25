import { defineStore } from 'pinia';
import { showToast } from 'vant';

const FAV_PREFIX = 'elm_fav_';

function getFavKey() {
  try {
    const user = JSON.parse(localStorage.getItem('user'));
    const userId = user?.userId || 'guest';
    return FAV_PREFIX + userId;
  } catch { return FAV_PREFIX + 'guest'; }
}

function loadFavorites() {
  try { return JSON.parse(localStorage.getItem(getFavKey())) || []; } catch { return []; }
}

function saveFavorites(ids) {
  localStorage.setItem(getFavKey(), JSON.stringify(ids));
}

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    merchantIds: loadFavorites()
  }),
  getters: {
    isFavorite: (state) => (merchantId) => state.merchantIds.includes(Number(merchantId)),
    count: (state) => state.merchantIds.length
  },
  actions: {
    toggle(merchantId) {
      const id = Number(merchantId);
      if (this.merchantIds.includes(id)) {
        this.merchantIds = this.merchantIds.filter((item) => item !== id);
        showToast('已取消收藏');
      } else {
        this.merchantIds.push(id);
        showToast('已收藏');
      }
      saveFavorites(this.merchantIds);
    },
    switchUser() {
      this.merchantIds = loadFavorites();
    }
  }
});
