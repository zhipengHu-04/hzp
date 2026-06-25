<template>
  <main class="page page-cart-view">
    <div class="page-header-v2">
      <button class="back-btn" @click="$router.back()"><i class="fas fa-chevron-left"></i></button>
      <div class="page-title-v2">购物车</div>
    </div>

    <div v-if="!cart.totalCount" class="empty-cart-v2">
      <i class="fas fa-shopping-cart"></i>
      <p>购物车是空的</p>
      <button class="btn-primary-v2" @click="$router.push('/')">去逛逛</button>
    </div>

    <div v-else class="cart-content-v2">
      <div v-for="group in cart.merchantList" :key="group.merchantInfo.id" class="merchant-group-v2">
        <div class="merchant-header-v2" @click="cart.toggleMerchantCheck(group.merchantInfo.id)">
          <div class="check-box" :class="{ checked: group.items.every(i => i.checked) }">
            <i class="fas fa-check" v-if="group.items.every(i => i.checked)"></i>
          </div>
          <img v-if="group.merchantInfo.image" :src="group.merchantInfo.image" class="merchant-avatar-v2" :alt="group.merchantInfo.name">
          <i v-else class="fas fa-store"></i>
          <span class="merchant-name-v2">{{ group.merchantInfo.name }}</span>
          <span class="merchant-delivery-v2" v-if="group.merchantInfo.deliveryFee > 0">配送费 ¥{{ group.merchantInfo.deliveryFee }}</span>
          <span class="merchant-delivery-v2 free" v-else>免配送费</span>
          <i class="fas fa-chevron-right" style="color:var(--text-light);font-size:10px;margin-left:auto;"></i>
        </div>

        <van-swipe-cell v-for="item in group.items" :key="item.foodId">
          <div class="cart-item-v2">
            <div class="check-box" :class="{ checked: item.checked }" @click="cart.toggleItemCheck(group.merchantInfo.id, item.foodId)">
              <i class="fas fa-check" v-if="item.checked"></i>
            </div>
            <img :src="item.foodImg" :alt="item.foodName" class="cart-item-img-v2">
            <div class="cart-item-info-v2">
              <div class="cart-item-name-v2">{{ item.foodName }}</div>
              <div class="cart-item-price-v2">
                <span class="unit-price">¥{{ Number(item.foodPrice).toFixed(2) }}</span>
                <span v-if="item.quantity > 1" class="total-price">× {{ item.quantity }} = ¥{{ (Number(item.foodPrice) * item.quantity).toFixed(2) }}</span>
              </div>
            </div>
            <div class="quantity-control-v2">
              <button class="qty-minus-v2" @click="cart.decreaseFood(group.merchantInfo.id, item.foodId)">
                <i class="fas fa-minus"></i>
              </button>
              <span class="qty-num-v2">{{ item.quantity }}</span>
              <button class="qty-plus-v2" @click="cart.addFood(group.merchantInfo, { id: item.foodId, foodName: item.foodName, foodPrice: item.foodPrice, image: item.foodImg, packingFee: item.packingFee || 0 })">
                <i class="fas fa-plus"></i>
              </button>
            </div>
          </div>
          <template #right>
            <div class="swipe-delete-v2" @click="cart.removeItem(group.merchantInfo.id, item.foodId)">删除</div>
          </template>
        </van-swipe-cell>
      </div>
    </div>

    <div v-if="cart.totalCount" class="cart-bottom-bar-v2">
      <div class="check-all-v2" @click="toggleAll">
        <div class="check-box" :class="{ checked: allChecked }">
          <i class="fas fa-check" v-if="allChecked"></i>
        </div>
        <span>全选</span>
      </div>
      <div class="cart-bottom-total-v2">
        <span class="cart-bottom-label-v2">合计：</span>
        <span class="cart-bottom-price-v2">¥{{ totalPayable.toFixed(1) }}</span>
      </div>
      <button class="cart-checkout-btn-v2" :class="{ disabled: !checkedCount }" @click="checkout">
        结算({{ checkedCount }})
      </button>
    </div>
  </main>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { showToast } from 'vant';
import { useCartStore } from '../stores/cart';

const router = useRouter();
const cart = useCartStore();

const checkedCount = computed(() => cart.checkedItems.reduce((s, i) => s + i.quantity, 0));

const totalPayable = computed(() => cart.totalCheckedPayable);

const allChecked = computed(() => {
  for (const group of cart.merchantList) {
    if (!group.items.every(i => i.checked)) return false;
  }
  return true;
});

function toggleAll() {
  cart.toggleAll(!allChecked.value);
}

function checkout() {
  if (!checkedCount.value) {
    showToast('请选择商品');
    return;
  }
  const checkedGroups = [];
  for (const group of cart.merchantList) {
    const checked = group.items.filter(i => i.checked);
    if (checked.length) checkedGroups.push({ merchantInfo: group.merchantInfo, items: checked });
  }
  const payload = encodeURIComponent(JSON.stringify(checkedGroups));
  router.push(`/orders?merchants=${payload}`);
}
</script>

<style scoped>
.page-cart-view { padding-bottom: 70px; }
.empty-cart-v2 { text-align: center; padding-top: 80px; }
.empty-cart-v2 i { font-size: 64px; color: var(--text-light); opacity: 0.3; display: block; margin-bottom: 16px; }
.empty-cart-v2 p { font-size: 16px; color: var(--text-secondary); margin-bottom: 24px; }

.cart-content-v2 { padding: 8px 0; }

.merchant-group-v2 { margin: 0 12px 12px; background: var(--card); border-radius: var(--radius-sm); overflow: hidden; box-shadow: var(--shadow-sm); }
.merchant-header-v2 { display: flex; align-items: center; gap: 8px; padding: 12px 12px 8px; cursor: pointer; }
.merchant-header-v2 i.fa-store { color: var(--gold); font-size: 14px; }
.merchant-avatar-v2 { width: 24px; height: 24px; border-radius: 4px; object-fit: cover; }
.merchant-name-v2 { font-weight: 600; font-size: 14px; }
.merchant-delivery-v2 { font-size: 11px; color: var(--text-light); margin-left: auto; }
.merchant-delivery-v2.free { color: var(--success); }

.cart-item-v2 { display: flex; align-items: center; gap: 10px; padding: 10px 12px; }
.cart-item-img-v2 { width: 52px; height: 52px; border-radius: var(--radius-xs); object-fit: cover; flex-shrink: 0; }
.cart-item-info-v2 { flex: 1; min-width: 0; }
.cart-item-name-v2 { font-size: 14px; font-weight: 500; margin-bottom: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cart-item-price-v2 { font-size: 14px; font-weight: 700; color: var(--accent); }
.unit-price { font-size: 15px; }
.total-price { font-size: 12px; color: var(--text-light); font-weight: 400; margin-left: 4px; }

.check-box { width: 20px; height: 20px; border-radius: 50%; border: 2px solid var(--border); flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 10px; color: #fff; cursor: pointer; transition: all 0.2s ease; }
.check-box.checked { background: var(--gold); border-color: var(--gold); }

.swipe-delete-v2 { height: 100%; display: flex; align-items: center; justify-content: center; width: 64px; color: #fff; font-size: 14px; background: #FF4D4F; cursor: pointer; }

.quantity-control-v2 { display: flex; align-items: center; gap: 4px; }

.qty-num-v2 {
  font-size: 14px;
  font-weight: 600;
  color: var(--text);
  min-width: 20px;
  text-align: center;
}

.qty-minus-v2, .qty-plus-v2 {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.qty-minus-v2 {
  background: var(--bg);
  color: var(--text-secondary);
  border: 1.5px solid var(--border);
}

.qty-minus-v2:active {
  transform: scale(0.9);
  background: var(--border);
}

.qty-plus-v2 {
  background: linear-gradient(135deg, var(--accent) 0%, #ff8c42 100%);
  color: #fff;
  box-shadow: 0 3px 10px rgba(255, 107, 53, 0.35);
}

.qty-plus-v2:active {
  transform: scale(0.85);
}

.cart-bottom-bar-v2 { position: fixed; bottom: 0; left: 0; right: 0; background: var(--card); display: flex; align-items: center; gap: 12px; padding: 10px 16px; box-shadow: 0 -2px 12px rgba(0,0,0,0.08); z-index: 100; max-width: 480px; margin: 0 auto; }
.check-all-v2 { display: flex; align-items: center; gap: 6px; cursor: pointer; font-size: 13px; white-space: nowrap; }
.cart-bottom-total-v2 { flex: 1; text-align: right; }
.cart-bottom-label-v2 { font-size: 13px; color: var(--text-secondary); }
.cart-bottom-price-v2 { font-size: 18px; font-weight: 700; color: var(--accent); }
.cart-checkout-btn-v2 { background: var(--gold); color: #fff; border: none; border-radius: 20px; padding: 10px 20px; font-size: 14px; font-weight: 600; cursor: pointer; white-space: nowrap; }
.cart-checkout-btn-v2:active { opacity: 0.8; }
.cart-checkout-btn-v2.disabled { opacity: 0.5; cursor: not-allowed; }
</style>
