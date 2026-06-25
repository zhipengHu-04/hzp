<template>
  <main class="page payment-page">
    <div class="payment-header">
      <button class="back-btn" @click="handleBack"><i class="fas fa-arrow-left"></i></button>
      <div class="page-title">确认支付</div>
    </div>

    <div class="payment-content" v-if="order">
      <div class="payment-amount-card">
        <div class="payment-label">支付金额</div>
        <div class="payment-amount">¥{{ total.toFixed(2) }}</div>
        <div class="payment-order-id">订单号：{{ orderId }}</div>
      </div>

      <div class="payment-method-section">
        <div class="section-title">支付方式</div>
        <div class="payment-method-list">
          <div class="payment-method-item" :class="{ active: paymentMethod === 'alipay' }" @click="paymentMethod = 'alipay'">
            <div class="method-icon alipay">
              <i class="fab fa-alipay"></i>
            </div>
            <div class="method-info">
              <div class="method-name">支付宝</div>
              <div class="method-desc">推荐使用</div>
            </div>
            <div class="method-check">
              <i class="fas fa-check-circle" v-if="paymentMethod === 'alipay'"></i>
              <i class="far fa-circle" v-else></i>
            </div>
          </div>
          <div class="payment-method-item" :class="{ active: paymentMethod === 'wechat' }" @click="paymentMethod = 'wechat'">
            <div class="method-icon wechat">
              <i class="fab fa-weixin"></i>
            </div>
            <div class="method-info">
              <div class="method-name">微信支付</div>
              <div class="method-desc">安全快捷</div>
            </div>
            <div class="method-check">
              <i class="fas fa-check-circle" v-if="paymentMethod === 'wechat'"></i>
              <i class="far fa-circle" v-else></i>
            </div>
          </div>
        </div>
      </div>

      <div class="payment-order-detail">
        <div class="section-title">订单详情</div>
        <div class="order-items">
          <div class="order-item" v-for="item in order.items" :key="item.id">
            <img :src="item.image || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop'" :alt="item.name" class="item-image">
            <div class="item-info">
              <div class="item-name">{{ item.name }}</div>
              <div class="item-price">¥{{ item.price }} × {{ item.count }}</div>
            </div>
            <div class="item-total">¥{{ (item.price * item.count).toFixed(2) }}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="payment-empty" v-else>
      <i class="fas fa-exclamation-circle" style="font-size:48px;color:var(--text-light);opacity:0.4;"></i>
      <p style="margin-top:16px;color:var(--text-secondary);">订单信息加载中...</p>
    </div>

    <div class="payment-footer" v-if="order">
      <button class="pay-btn" @click="doPay">
        <i class="fas fa-lock"></i>
        立即支付 ¥{{ total.toFixed(2) }}
      </button>
      <div class="pay-hint">点击支付即表示同意《支付服务协议》</div>
    </div>

    <Teleport to="body">
      <Transition name="dialog-fade">
        <div class="back-dialog-overlay" v-if="showBackDialog" @click.self="leaveWithoutCart">
          <div class="back-dialog-sheet anim-scale-in">
            <div class="back-dialog-icon">
              <i class="fas fa-shopping-cart"></i>
            </div>
            <div class="back-dialog-title">暂不支付</div>
            <div class="back-dialog-desc">未支付的商品要加入购物车吗？</div>
            <div class="back-dialog-preview" v-if="order">
              <div class="preview-items">
                <div class="preview-item" v-for="item in (order.items || []).slice(0, 3)" :key="item.id">
                  <img :src="item.image || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop'" class="preview-img">
                  <div class="preview-info">
                    <div class="preview-name">{{ item.name }}</div>
                    <div class="preview-price">¥{{ item.price }} × {{ item.count || 1 }}</div>
                  </div>
                </div>
              </div>
            </div>
            <div class="back-dialog-actions">
              <button class="back-dialog-btn secondary" @click="leaveWithoutCart">直接离开</button>
              <button class="back-dialog-btn primary" @click="addToCartAndGoBack">加入购物车</button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </main>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { showToast } from 'vant';
import { useCartStore } from '../stores/cart';
import { useOrderStore } from '../stores/order';

const route = useRoute();
const router = useRouter();
const cart = useCartStore();
const orderStore = useOrderStore();

const orderId = route.params.orderId;
const total = ref(0);
const paymentMethod = ref('alipay');

const order = computed(() => orderStore.list.find(o => String(o.id) === String(orderId)));

onMounted(async () => {
  if (!orderStore.list.length) {
    await orderStore.load();
  }
  if (order.value) {
    total.value = Number(order.value.total);
  }
});

const showBackDialog = ref(false);

function addToCartAndGoBack() {
  const o = order.value;
  if (!o) { router.back(); return; }

  const merchantInfo = {
    id: o.merchantId,
    name: o.merchantName || '未知商家',
    image: '',
    deliveryFee: 0,
    minOrder: 0,
    starPrice: 0
  };
  const foodList = (o.items || []).map(item => ({
    id: item.id,
    foodName: item.name,
    foodPrice: item.price,
    image: item.image || '',
    quantity: item.count || 1,
    packingFee: item.packingFee || 0
  }));
  cart.addFoods(merchantInfo, foodList);
  showBackDialog.value = false;
  showToast('已加入购物车');
  router.replace(`/businessInfo/${o.merchantId}`);
}

function leaveWithoutCart() {
  const o = order.value;
  showBackDialog.value = false;
  if (o?.merchantId) {
    router.replace(`/businessInfo/${o.merchantId}`);
  } else {
    router.replace('/');
  }
}

function handleBack() {
  if (!order.value) { router.back(); return; }
  showBackDialog.value = true;
}

async function doPay() {
  showToast({ message: '支付成功', type: 'success' });
  await orderStore.pay(orderId);
  cart.clearChecked();
  router.replace('/orderList');
}
</script>

<style scoped>
.payment-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: linear-gradient(180deg, var(--accent) 0%, var(--bg) 30%);
}

.payment-header {
  display: flex;
  align-items: center;
  padding: 16px;
  position: relative;
  z-index: 10;
}

.payment-header .back-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255,255,255,0.2);
  border: none;
  color: #fff;
  font-size: 16px;
  cursor: pointer;
}

.payment-header .page-title {
  flex: 1;
  text-align: center;
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  margin-right: 36px;
}

.payment-content {
  flex: 1;
  padding: 0 16px;
  margin-top: -20px;
  position: relative;
  z-index: 5;
}

.payment-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.payment-amount-card {
  background: #fff;
  border-radius: 16px;
  padding: 32px 24px;
  text-align: center;
  box-shadow: 0 8px 32px rgba(0,0,0,0.1);
}

.payment-label {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.payment-amount {
  font-size: 48px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 8px;
}

.payment-order-id {
  font-size: 12px;
  color: var(--text-light);
}

.payment-method-section {
  margin-top: 24px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 12px;
  color: var(--text);
}

.payment-method-list {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
}

.payment-method-item {
  display: flex;
  align-items: center;
  padding: 16px;
  cursor: pointer;
  transition: background 0.2s;
}

.payment-method-item:not(:last-child) {
  border-bottom: 1px solid var(--border);
}

.payment-method-item:active {
  background: var(--bg);
}

.payment-method-item.active {
  background: var(--accent-light);
}

.method-icon {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  margin-right: 12px;
}

.method-icon.alipay {
  background: #e6f7ff;
  color: #1677ff;
}

.method-icon.wechat {
  background: #e6ffe6;
  color: #07c160;
}

.method-info {
  flex: 1;
}

.method-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
}

.method-desc {
  font-size: 12px;
  color: var(--text-light);
  margin-top: 2px;
}

.method-check {
  font-size: 22px;
  color: var(--accent);
}

.payment-order-detail {
  margin-top: 24px;
  margin-bottom: 24px;
}

.order-items {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
}

.order-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
}

.order-item:not(:last-child) {
  border-bottom: 1px solid var(--border);
}

.item-image {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  object-fit: cover;
  margin-right: 12px;
}

.item-info {
  flex: 1;
  min-width: 0;
}

.item-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-price {
  font-size: 12px;
  color: var(--text-light);
  margin-top: 4px;
}

.item-total {
  font-size: 14px;
  font-weight: 600;
  color: var(--accent);
}

.payment-footer {
  padding: 16px;
  padding-bottom: calc(16px + env(safe-area-inset-bottom, 0));
  background: #fff;
  box-shadow: 0 -4px 16px rgba(0,0,0,0.05);
}

.pay-btn {
  width: 100%;
  height: 52px;
  border-radius: 26px;
  background: linear-gradient(135deg, var(--accent) 0%, #ff8c42 100%);
  border: none;
  color: #fff;
  font-size: 17px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.pay-btn:active {
  transform: scale(0.98);
}

.pay-btn i {
  font-size: 14px;
}

.pay-hint {
  text-align: center;
  font-size: 11px;
  color: var(--text-light);
  margin-top: 12px;
}

.back-dialog-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 9999;
  padding: 0 0 calc(env(safe-area-inset-bottom, 0) + 20px);
}

.back-dialog-sheet {
  background: var(--card);
  border-radius: 20px 20px 0 0;
  width: 100%;
  max-width: 480px;
  padding: 28px 24px 24px;
  position: relative;
}

.back-dialog-icon {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--gold-light), #FFF5E6);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  font-size: 24px;
  color: var(--gold);
}

.back-dialog-title {
  font-size: 18px;
  font-weight: 700;
  text-align: center;
  color: var(--text);
  margin-bottom: 6px;
}

.back-dialog-desc {
  font-size: 13px;
  color: var(--text-secondary);
  text-align: center;
  margin-bottom: 20px;
}

.back-dialog-preview {
  background: var(--bg);
  border-radius: 12px;
  padding: 12px;
  margin-bottom: 20px;
}

.preview-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 0;
}

.preview-item:not(:last-child) {
  border-bottom: 1px solid var(--border);
}

.preview-img {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
}

.preview-info {
  flex: 1;
  min-width: 0;
}

.preview-name {
  font-size: 13px;
  font-weight: 500;
  color: var(--text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.preview-price {
  font-size: 12px;
  color: var(--text-light);
  margin-top: 2px;
}

.back-dialog-actions {
  display: flex;
  gap: 12px;
}

.back-dialog-btn {
  flex: 1;
  padding: 14px;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
}

.back-dialog-btn:active {
  transform: scale(0.97);
}

.back-dialog-btn.secondary {
  background: var(--bg);
  color: var(--text-secondary);
}

.back-dialog-btn.primary {
  background: linear-gradient(135deg, var(--accent) 0%, #ff8c42 100%);
  color: #fff;
  box-shadow: 0 4px 16px rgba(255, 107, 53, 0.3);
}

.dialog-fade-enter-active,
.dialog-fade-leave-active {
  transition: opacity 0.25s ease;
}

.dialog-fade-enter-active .back-dialog-sheet,
.dialog-fade-leave-active .back-dialog-sheet {
  transition: transform 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}

.dialog-fade-enter-from,
.dialog-fade-leave-to {
  opacity: 0;
}

.dialog-fade-enter-from .back-dialog-sheet {
  transform: translateY(100%);
}

.dialog-fade-leave-to .back-dialog-sheet {
  transform: translateY(100%);
}
</style>
