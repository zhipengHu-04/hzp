<template>
  <main class="page page-submit">
    <div class="page-header-v2">
      <button class="back-btn" @click="$router.back()"><i class="fas fa-chevron-left"></i></button>
      <div class="page-title-v2">确认订单</div>
    </div>

    <div v-if="!hasContent" class="content" style="padding-top: 80px; text-align: center;">
      <div style="width: 120px; height: 120px; border-radius: 50%; background: var(--card); display: flex; align-items: center; justify-content: center; margin: 0 auto 24px; box-shadow: var(--shadow);">
        <i class="fas fa-shopping-cart" style="font-size: 48px; color: var(--text-light); opacity: 0.4;"></i>
      </div>
      <h2 style="font-size: 18px; font-weight: 700; margin-bottom: 8px; color: var(--text);">没有订单信息</h2>
      <p style="font-size: 14px; color: var(--text-secondary); margin-bottom: 32px;">请先去选购商品</p>
      <button class="btn-primary-v2" style="max-width: 200px; margin: 0 auto;" @click="$router.push('/')">去逛逛</button>
    </div>

    <template v-else>
      <div class="section-card-v2" @click="$router.push({ path: '/userAddress', query: { from: 'orders' } })" style="cursor: pointer;">
        <div class="address-item-v2">
          <i class="fas fa-map-marker-alt"></i>
          <div class="address-info-v2">
            <div class="address-name-v2">{{ addressStore.selectedAddress?.name || '请选择收货地址' }} {{ addressStore.selectedAddress?.tel || '' }}</div>
            <div class="address-detail-v2">{{ addressStore.selectedAddress ? (addressStore.selectedAddress.area + ' ' + addressStore.selectedAddress.detail) : '' }}</div>
          </div>
          <i class="fas fa-chevron-right" style="color: var(--text-light);"></i>
        </div>
      </div>

      <div v-for="(group, idx) in groups" :key="idx" class="section-card-v2">
        <div class="section-title-v2">
          <i class="fas fa-store" style="color: var(--gold);"></i> {{ group.merchantInfo.name }}
        </div>
        <div v-for="item in group.items" :key="item.foodId" class="order-food-item-v2">
          <img :src="item.foodImg" :alt="item.foodName">
          <div class="food-info">
            <div class="food-name">{{ item.foodName }} x{{ item.quantity }}</div>
            <div class="food-price">¥{{ (Number(item.foodPrice) * item.quantity).toFixed(2) }}</div>
          </div>
        </div>
        <div v-if="group.totals" class="order-summary-row-v2"><span>配送费</span><span>¥{{ group.totals.deliveryFee.toFixed(2) }}</span></div>
        <div class="order-summary-row-v2 total"><span>合计</span><span class="price">¥{{ (group.totals?.payableTotal || 0).toFixed(2) }}</span></div>
      </div>

      <div class="section-card-v2">
        <div style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;" @click="showRemarkInput">
          <span style="font-weight:600;">订单备注</span>
          <span style="color:var(--text-light);font-size:13px;">
            {{ remark || '口味、偏好等' }} <i class="fas fa-chevron-right" style="font-size:10px;"></i>
          </span>
        </div>
      </div>

      <van-popup v-model:show="showRemark" position="bottom" :style="{ height: '40%', maxWidth: '480px', margin: '0 auto', left: '0', right: '0' }" round>
        <div style="padding: 20px 16px;">
          <div style="font-weight: 700; font-size: 16px; margin-bottom: 16px; text-align: center;">订单备注</div>
          <textarea v-model="remark" placeholder="请输入口味、偏好等备注信息（如：少辣、不要葱、多放香菜等）" style="width: 100%; height: 120px; border: 1px solid var(--border); border-radius: var(--radius-xs); padding: 12px; font-size: 14px; resize: none; outline: none; background: var(--bg);"></textarea>
          <div style="display: flex; gap: 10px; margin-top: 16px;">
            <button class="btn-primary-v2" style="flex: 1; background: transparent; border: 1px solid var(--border); color: var(--text-secondary);" @click="showRemark = false">取消</button>
            <button class="btn-primary-v2" style="flex: 1;" @click="showRemark = false; showToast('备注已保存')">确认</button>
          </div>
        </div>
      </van-popup>

      <div class="section-card-v2">
        <div class="section-title-v2">支付方式</div>
        <label style="display:flex;align-items:center;gap:12px;cursor:pointer;margin-bottom:14px;" @click="paymentMethod = 'alipay'">
          <i class="fab fa-alipay" style="font-size:26px;color:#1677FF;"></i>
          <span style="flex:1;font-weight:500;">支付宝</span>
          <div style="width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:10px;" :style="paymentMethod === 'alipay' ? { background: 'var(--gold)' } : { border: '2px solid var(--border)' }">
            <i class="fas fa-check" v-if="paymentMethod === 'alipay'"></i>
          </div>
        </label>
        <label style="display:flex;align-items:center;gap:12px;cursor:pointer;" @click="paymentMethod = 'wechat'">
          <i class="fab fa-weixin" style="font-size:26px;color:#07C160;"></i>
          <span style="flex:1;font-weight:500;">微信支付</span>
          <div style="width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:10px;" :style="paymentMethod === 'wechat' ? { background: 'var(--gold)' } : { border: '2px solid var(--border)' }">
            <i class="fas fa-check" v-if="paymentMethod === 'wechat'"></i>
          </div>
        </label>
      </div>

      <div class="section-card-v2" @click="showCouponPicker = true" style="cursor: pointer;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-weight:600;">红包/优惠券</span>
          <span style="color:var(--text-light);font-size:13px;">
            {{ coupon.selected ? '¥' + coupon.discountAmount : (coupon.available.length + '张可用') }} <i class="fas fa-chevron-right" style="font-size:10px;"></i>
          </span>
        </div>
      </div>

      <van-popup v-model:show="showCouponPicker" position="bottom" :style="{ height: '50%', maxWidth: '480px', margin: '0 auto', left: '0', right: '0' }" round>
        <div style="padding: 20px 16px;">
          <div style="font-weight: 700; font-size: 16px; margin-bottom: 16px; text-align: center;">选择红包</div>
          <div v-for="c in coupon.available" :key="c.id" class="card" style="display: flex; align-items: center; gap: 14px; padding: 16px; margin-bottom: 12px; cursor: pointer;" :style="coupon.selectedId === c.id ? { border: '2px solid var(--accent)' } : {}" @click="coupon.select(c.id); showCouponPicker = false">
            <div style="flex-shrink: 0; width: 50px; height: 50px; border-radius: 50%; background: var(--gold-light); display: flex; align-items: center; justify-content: center; color: var(--gold); font-size: 18px;">
              <i class="fas fa-ticket-alt"></i>
            </div>
            <div style="flex: 1; min-width: 0;">
              <div style="font-weight: 600; font-size: 14px; margin-bottom: 4px;">{{ c.name }}</div>
              <div style="font-size: 12px; color: var(--text-light);">{{ c.desc }}</div>
            </div>
            <div style="flex-shrink: 0; color: var(--accent); font-weight: 700; font-size: 16px;">¥{{ c.amount }}</div>
          </div>
          <div v-if="!coupon.available.length" style="text-align: center; padding: 40px 0; color: var(--text-light);">暂无可用红包</div>
          <div style="margin-top: 12px;">
            <button class="btn-primary-v2" style="width: 100%; background: transparent; border: 1px solid var(--border); color: var(--text-secondary);" @click="coupon.reset(); showCouponPicker = false">不使用红包</button>
          </div>
        </div>
      </van-popup>

      <div class="submit-bar-v2">
        <div class="total-price">共 {{ groups.length }} 单，实付：<span>¥{{ grandTotal.toFixed(2) }}</span></div>
        <button class="cart-btn-v2" @click="submitAllOrders">{{ paymentMethod === 'alipay' ? '提交订单' : '提交订单' }}</button>
      </div>
    </template>
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { showToast } from 'vant';
import { mockApi } from '../api/mock';
import { useAddressStore } from '../stores/address';
import { useOrderStore } from '../stores/order';
import { useCartStore } from '../stores/cart';
import { useCouponStore } from '../stores/coupon';

const route = useRoute();
const router = useRouter();
const addressStore = useAddressStore();
const orderStore = useOrderStore();
const cart = useCartStore();
const coupon = useCouponStore();
const remark = ref('');
const showRemark = ref(false);
const paymentMethod = ref('alipay');
const groups = ref([]);
const buyNowInfo = ref(null);
const showCouponPicker = ref(false);

const hasContent = computed(() => groups.value.length > 0 || buyNowInfo.value !== null);

const grandTotal = computed(() => {
  let total = 0;
  if (buyNowInfo.value) {
    total = buyNowInfo.value.payableTotal;
  } else {
    total = groups.value.reduce((s, g) => s + (g.totals?.payableTotal || 0), 0);
  }
  return Math.max(0, total - coupon.discountAmount);
});

function showRemarkInput() { showRemark.value = true; }

onMounted(async () => {
  addressStore.load();
  const isBuyNow = route.query.buyNow === '1';
  if (isBuyNow) {
    const mid = Number(route.query.merchantId);
    const foodId = Number(route.query.foodId);
    const count = Number(route.query.count) || 1;
    const merchants = await mockApi.listMerchants();
    const foodList = await mockApi.listFoods(mid);
    const merchant = merchants.find(m => m.id === mid);
    const food = foodList.find(f => f.id === foodId);
    if (merchant && food) {
      const goodsTotal = food.price * count;
      const packingTotal = (food.packingFee || 0) * count;
      const deliveryFee = merchant.deliveryFee || 0;
      buyNowInfo.value = {
        merchant,
        food,
        count,
        goodsTotal,
        packingTotal,
        deliveryFee,
        payableTotal: goodsTotal + packingTotal + deliveryFee
      };
    }
  } else {
    const raw = route.query.merchants;
    if (raw) {
      try {
        const parsed = JSON.parse(decodeURIComponent(raw));
        for (const g of parsed) {
          const goodsTotal = g.items.reduce((s, i) => s + Number(i.foodPrice) * i.quantity, 0);
          g.totals = { goodsTotal, deliveryFee: g.merchantInfo.deliveryFee || 0, payableTotal: goodsTotal + (g.merchantInfo.deliveryFee || 0) };
        }
        groups.value = parsed;
      } catch { router.push('/'); }
    }
  }
});

async function submitAllOrders() {
  if (!addressStore.selectedAddress) return showToast('请选择收货地址');

  if (!buyNowInfo.value) {
    for (const g of groups.value) {
      const goodsTotal = g.items.reduce((s, i) => s + Number(i.foodPrice) * i.quantity, 0);
      const minOrder = g.merchantInfo.minOrder || g.merchantInfo.starPrice || 0;
      if (minOrder > 0 && goodsTotal < minOrder) {
        return showToast(`${g.merchantInfo.name} 起送价 ¥${minOrder}，还差 ¥${(minOrder - goodsTotal).toFixed(2)}`);
      }
    }
  }

  const createdOrders = [];
  try {
    if (buyNowInfo.value) {
      const info = buyNowInfo.value;
      const order = await orderStore.create({
        merchantId: info.merchant.id,
        items: [{ id: info.food.id, name: info.food.name, price: info.food.price, count: info.count, image: info.food.image }],
        address: addressStore.selectedAddress,
        total: info.payableTotal,
        remark: remark.value,
        paymentMethod: paymentMethod.value,
        couponId: coupon.selectedId,
        couponDiscount: coupon.discountAmount
      });
      if (order) createdOrders.push(order);
    } else {
      for (const g of groups.value) {
        const order = await orderStore.create({
          merchantId: g.merchantInfo.id,
          items: g.items.map(i => ({ id: i.foodId, name: i.foodName, price: i.foodPrice, count: i.quantity, image: i.foodImg })),
          address: addressStore.selectedAddress,
          total: g.totals.payableTotal,
          remark: remark.value,
          paymentMethod: paymentMethod.value,
          couponId: null,
          couponDiscount: 0
        });
        if (order) createdOrders.push(order);
      }
    }
  } catch {}
  if (!createdOrders.length) return showToast('提交失败，请重试');
  if (createdOrders.length === 1) {
    router.push(`/payment/${createdOrders[0].id}`);
  } else {
    cart.clearChecked();
    router.push('/orderList');
  }
}
</script>
