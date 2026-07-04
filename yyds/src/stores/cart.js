import { defineStore } from 'pinia';

const CART_PREFIX = 'elm_cart_';

function getCartKey() {
  try {
    const user = JSON.parse(localStorage.getItem('user'));
    const userId = user?.userId || 'guest';
    return CART_PREFIX + userId;
  } catch { return CART_PREFIX + 'guest'; }
}

function loadCart() {
  try { return JSON.parse(localStorage.getItem(getCartKey())) || {}; } catch { return {}; }
}

function saveCart(data) {
  try { localStorage.setItem(getCartKey(), JSON.stringify(data)); } catch {}
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    merchants: loadCart()
  }),
  getters: {
    totalCount: (state) => {
      let sum = 0;
      for (const key in state.merchants) {
        for (const item of state.merchants[key].items) sum += item.quantity;
      }
      return sum;
    },
    merchantList: (state) => Object.values(state.merchants),
    checkedItems: (state) => {
      const all = [];
      for (const key in state.merchants) {
        all.push(...state.merchants[key].items.filter(i => i.checked));
      }
      return all;
    },
    totalCheckedPayable: (state) => {
      let total = 0;
      for (const key in state.merchants) {
        const group = state.merchants[key];
        const checked = group.items.filter(i => i.checked);
        if (checked.length === 0) continue;
        const goodsTotal = checked.reduce((s, i) => s + Number(i.foodPrice) * i.quantity, 0);
        total += goodsTotal + (group.merchantInfo.deliveryFee || 0);
      }
      return total;
    }
  },
  actions: {
    getMerchantItems(merchantId) {
      const group = this.merchants[String(merchantId)];
      return group ? group.items : [];
    },
    getMerchantCount(merchantId) {
      return this.getMerchantItems(merchantId).reduce((sum, i) => sum + i.quantity, 0);
    },
    getMerchantTotals(merchantId) {
      const items = this.getMerchantItems(merchantId);
      const m = this.merchants[String(merchantId)]?.merchantInfo;
      const goodsTotal = items.reduce((s, i) => s + Number(i.foodPrice) * i.quantity, 0);
      const packingTotal = items.reduce((s, i) => s + Number(i.packingFee || 0) * i.quantity, 0);
      return { goodsTotal, packingTotal, deliveryFee: m?.deliveryFee || 0, payableTotal: goodsTotal + packingTotal + (m?.deliveryFee || 0) };
    },
    getFoodCount(merchantId, foodId) {
      const item = this.getMerchantItems(merchantId).find(i => i.foodId === foodId);
      return item ? item.quantity : 0;
    },
    _ensureGroup(merchant) {
      const mid = String(merchant.id);
      if (!this.merchants[mid]) {
        this.merchants[mid] = {
          merchantInfo: {
            id: merchant.id,
            name: merchant.businessName || merchant.name,
            image: merchant.image || '',
            deliveryFee: merchant.deliveryFee || 0,
            minOrder: merchant.minOrder || merchant.starPrice || 0,
            starPrice: merchant.starPrice || 0
          },
          items: []
        };
      }
      return this.merchants[mid];
    },
    addFood(merchant, food) {
      const group = this._ensureGroup(merchant);
      const foodIdNum = Number(food.id);
      const existing = group.items.find(i => Number(i.foodId) === foodIdNum);
      if (existing) {
        existing.quantity += (food.quantity || 1);
      } else {
        group.items.push({
          foodId: foodIdNum,
          foodName: food.foodName || food.name,
          foodPrice: Number(food.foodPrice || food.price),
          foodImg: food.foodImg || food.image || '',
          quantity: food.quantity || 1,
          packingFee: Number(food.packingFee || 0),
          businessName: merchant.businessName || merchant.name,
          businessId: merchant.id,
          checked: true
        });
      }
      saveCart(this.merchants);
    },
    addFoods(merchant, foodList) {
      const group = this._ensureGroup(merchant);
      for (const food of foodList) {
        const foodIdNum = Number(food.id);
        const existing = group.items.find(i => Number(i.foodId) === foodIdNum);
        if (existing) {
          existing.quantity += (food.quantity || 1);
        } else {
          group.items.push({
            foodId: foodIdNum,
            foodName: food.foodName || food.name,
            foodPrice: Number(food.foodPrice || food.price),
            foodImg: food.foodImg || food.image || '',
            quantity: food.quantity || 1,
            packingFee: Number(food.packingFee || 0),
            businessName: merchant.businessName || merchant.name,
            businessId: merchant.id,
            checked: true
          });
        }
      }
      saveCart(this.merchants);
    },
    decreaseFood(merchantId, foodId) {
      const group = this.merchants[String(merchantId)];
      if (!group) return;
      const foodIdNum = Number(foodId);
      const idx = group.items.findIndex(i => Number(i.foodId) === foodIdNum);
      if (idx === -1) return;
      if (group.items[idx].quantity > 1) {
        group.items[idx].quantity -= 1;
      } else {
        group.items.splice(idx, 1);
        if (group.items.length === 0) {
          delete this.merchants[String(merchantId)];
        }
      }
      saveCart(this.merchants);
    },
    removeItem(merchantId, foodId) {
      const group = this.merchants[String(merchantId)];
      if (!group) return;
      const idx = group.items.findIndex(i => Number(i.foodId) === Number(foodId));
      if (idx !== -1) {
        group.items.splice(idx, 1);
        if (group.items.length === 0) delete this.merchants[String(merchantId)];
      }
      saveCart(this.merchants);
    },
    toggleItemCheck(merchantId, foodId) {
      const group = this.merchants[String(merchantId)];
      if (!group) return;
      const item = group.items.find(i => Number(i.foodId) === Number(foodId));
      if (item) item.checked = !item.checked;
      saveCart(this.merchants);
    },
    toggleMerchantCheck(merchantId) {
      const group = this.merchants[String(merchantId)];
      if (!group) return;
      const allChecked = group.items.every(i => i.checked);
      group.items.forEach(i => { i.checked = !allChecked; });
      saveCart(this.merchants);
    },
    toggleAll(checked) {
      for (const key in this.merchants) {
        this.merchants[key].items.forEach(i => { i.checked = checked; });
      }
      saveCart(this.merchants);
    },
    clearChecked() {
      for (const key in this.merchants) {
        const group = this.merchants[key];
        for (let i = group.items.length - 1; i >= 0; i--) {
          if (group.items[i].checked) group.items.splice(i, 1);
        }
        if (group.items.length === 0) delete this.merchants[key];
      }
      saveCart(this.merchants);
    },
    clearCart() {
      this.merchants = {};
      saveCart({});
    },
    switchUser() {
      this.merchants = loadCart();
    }
  }
});
