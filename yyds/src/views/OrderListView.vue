<template>
  <main class="page">
    <div class="page-header-v2" style="border-bottom:none;">
      <div class="page-title-v2">我的订单</div>
    </div>

    <div class="tab-bar-v2">
      <button class="tab-item-v2" :class="{ active: activeTab === 'all' }" @click="activeTab = 'all'">全部</button>
      <button class="tab-item-v2" :class="{ active: activeTab === 'pending' }" @click="activeTab = 'pending'">待支付</button>
      <button class="tab-item-v2" :class="{ active: activeTab === 'accepted' }" @click="activeTab = 'accepted'">待接单</button>
      <button class="tab-item-v2" :class="{ active: activeTab === 'making' }" @click="activeTab = 'making'">制作中</button>
      <button class="tab-item-v2" :class="{ active: activeTab === 'delivering' }" @click="activeTab = 'delivering'">配送中</button>
      <button class="tab-item-v2" :class="{ active: activeTab === 'completed' }" @click="activeTab = 'completed'">已完成</button>
    </div>

    <div style="padding-top: 10px;">
      <div v-for="order in filteredOrders" :key="order.id" class="order-item-v2">
        <div class="order-item-header-v2">
          <div class="order-shop-name-v2">
            <i class="fas fa-store"></i> {{ order.merchantName }}
          </div>
          <div class="order-status-v2" :class="statusClass(order.status)">
            {{ order.status }}
          </div>
        </div>

        <div class="order-item-body-v2">
          <img :src="order.items?.[0]?.image || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop'" :alt="order.merchantName">
          <div class="order-item-info-v2">
            <div class="order-item-name-v2">{{ order.items?.map(i => i.name + ' x' + i.count).join('、') || '订单商品' }}</div>
            <div class="order-item-meta-v2">{{ order.createdAt }}</div>
            <div class="order-item-meta-v2" v-if="order.address">送至：{{ order.address }}</div>
          </div>
        </div>

        <div class="order-status-flow-v2" v-if="order.status !== '已完成' && order.status !== '已取消'">
          <div class="flow-step" :class="{ active: isStepActive(order.status, '待支付') }">
            <div class="flow-dot"></div>
            <span>待支付</span>
          </div>
          <div class="flow-line" :class="{ active: isStepActive(order.status, '待接单') }"></div>
          <div class="flow-step" :class="{ active: isStepActive(order.status, '待接单') }">
            <div class="flow-dot"></div>
            <span>待接单</span>
          </div>
          <div class="flow-line" :class="{ active: isStepActive(order.status, '制作中') }"></div>
          <div class="flow-step" :class="{ active: isStepActive(order.status, '制作中') }">
            <div class="flow-dot"></div>
            <span>制作中</span>
          </div>
          <div class="flow-line" :class="{ active: isStepActive(order.status, '配送中') }"></div>
          <div class="flow-step" :class="{ active: isStepActive(order.status, '配送中') }">
            <div class="flow-dot"></div>
            <span>配送中</span>
          </div>
          <div class="flow-line" :class="{ active: isStepActive(order.status, '已完成') }"></div>
          <div class="flow-step" :class="{ active: order.status === '已完成' }">
            <div class="flow-dot"></div>
            <span>已完成</span>
          </div>
        </div>

        <div class="order-item-footer-v2">
          <div class="order-item-price-v2">实付 <span>¥{{ Number(order.total).toFixed(2) }}</span></div>
          <div class="order-item-actions-v2">
            <button v-if="order.status === '待支付'" class="action-btn-v2 primary" @click="payNow(order)">去支付</button>
            <button v-if="order.status === '待支付'" class="action-btn-v2" @click="cancelOrder(order)">取消</button>

            <button v-if="order.status === '待接单' || order.status === '制作中' || order.status === '配送中'" class="action-btn-v2 primary" @click="simulateAdvance(order)">
              {{ advanceLabel(order.status) }}
            </button>

            <button v-if="order.status === '已完成'" class="action-btn-v2 primary" @click="openReview(order)">评价</button>
            <button class="action-btn-v2" @click="again(order)">再来一单</button>
            <button class="action-btn-v2 danger" @click="removeOrder(order)">删除</button>
          </div>
        </div>
      </div>

      <div v-if="!filteredOrders.length" class="empty-state">
        <i class="fas fa-file-alt" style="font-size:56px;opacity:0.4;display:block;margin-bottom:16px;"></i>
        <p>暂无{{ tabLabel }}订单</p>
      </div>
    </div>

    <BottomTabbar />

    <van-popup v-model:show="showReview" position="bottom" :style="{ height: '55%', maxWidth: '480px', margin: '0 auto', left: '0', right: '0' }" round>
      <div style="padding: 20px 16px;">
        <div style="font-weight: 700; font-size: 16px; margin-bottom: 16px; text-align: center;">评价订单</div>
        <div style="text-align: center; margin-bottom: 16px;">
          <div style="font-size: 14px; color: var(--text-secondary); margin-bottom: 10px;">{{ reviewOrder?.merchantName }}</div>
          <div style="display: flex; justify-content: center; gap: 8px;">
            <button v-for="i in 5" :key="i" style="border: none; background: none; font-size: 28px; padding: 4px;" @click="reviewRating = i">
              <i class="fas fa-star" :style="{ color: i <= reviewRating ? 'var(--gold)' : '#ddd' }"></i>
            </button>
          </div>
          <div style="font-size: 13px; color: var(--text-light); margin-top: 6px;">{{ ['', '非常差', '差', '一般', '好', '非常好'][reviewRating] }}</div>
        </div>
        <textarea v-model="reviewText" placeholder="分享您的用餐体验，帮助其他用户" style="width: 100%; height: 100px; border: 1px solid var(--border); border-radius: var(--radius-xs); padding: 12px; font-size: 14px; resize: none; outline: none; background: var(--bg);"></textarea>
        <div style="display: flex; gap: 10px; margin-top: 16px;">
          <button class="btn-primary-v2" style="flex: 1; background: transparent; border: 1px solid var(--border); color: var(--text-secondary);" @click="showReview = false">取消</button>
          <button class="btn-primary-v2" style="flex: 1;" @click="submitReview">提交评价</button>
        </div>
      </div>
    </van-popup>
  </main>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { showToast, showConfirmDialog } from 'vant';
import { useCartStore } from '../stores/cart';
import { useOrderStore } from '../stores/order';
import BottomTabbar from '../components/BottomTabbar.vue';

const route = useRoute();
const router = useRouter();
const cart = useCartStore();
const orderStore = useOrderStore();
const showReview = ref(false);
const reviewOrder = ref(null);
const reviewRating = ref(5);
const reviewText = ref('');
const tabMap = { pending: 'pending', accepted: 'accepted', making: 'making', delivering: 'delivering', completed: 'completed' };
const activeTab = ref(tabMap[route.query.tab] || 'all');

const tabLabel = computed(() => {
  const map = { all: '', pending: '待支付', accepted: '待接单', making: '制作中', delivering: '配送中', completed: '已完成' };
  return map[activeTab.value] || '';
});

const filteredOrders = computed(() => {
  if (activeTab.value === 'all') return orderStore.list;
  if (activeTab.value === 'pending') return orderStore.list.filter((o) => o.status === '待支付');
  if (activeTab.value === 'accepted') return orderStore.list.filter((o) => o.status === '待接单');
  if (activeTab.value === 'making') return orderStore.list.filter((o) => o.status === '制作中');
  if (activeTab.value === 'delivering') return orderStore.list.filter((o) => o.status === '配送中');
  if (activeTab.value === 'completed') return orderStore.list.filter((o) => o.status === '已完成');
  return orderStore.list;
});

onMounted(() => orderStore.load());

function statusClass(status) {
  const map = { '待支付': 'pending', '待接单': 'waiting', '制作中': 'waiting', '配送中': 'waiting', '已完成': 'success', '已取消': 'cancelled' };
  return map[status] || '';
}

const statusOrder = ['待支付', '待接单', '制作中', '配送中', '已完成'];

function isStepActive(currentStatus, stepName) {
  return statusOrder.indexOf(currentStatus) >= statusOrder.indexOf(stepName);
}

function advanceLabel(status) {
  const map = { '待接单': '模拟接单', '制作中': '模拟出餐', '配送中': '模拟送达' };
  return map[status] || '推进';
}

async function simulateAdvance(order) {
  await orderStore.advance(order.id);
  showToast('状态已更新');
}

async function cancelOrder(order) {
  try {
    await showConfirmDialog({ title: '取消订单', message: '确定要取消这个订单吗？' });
    await orderStore.cancel(order.id);
    showToast('订单已取消');
  } catch {}
}

async function removeOrder(order) {
  try {
    await showConfirmDialog({ title: '删除订单', message: '确定要删除这个订单吗？删除后不可恢复。' });
    await orderStore.remove(order.id);
    showToast('订单已删除');
  } catch {}
}

async function again(order) {
  const merchantInfo = {
    id: order.merchantId,
    name: order.merchantName || '未知商家',
    image: '',
    deliveryFee: 0,
    minOrder: 0,
    starPrice: 0
  };
  const foodList = order.items.map(foodItem => ({
    id: foodItem.id,
    foodName: foodItem.name,
    foodPrice: foodItem.price,
    image: foodItem.image || '',
    quantity: foodItem.count,
    packingFee: foodItem.packingFee || 0
  }));
  cart.addFoods(merchantInfo, foodList);
  showToast('已加入购物车');
  router.push('/cart');
}

function payNow(order) {
  router.push(`/payment/${order.id}`);
}

function openReview(order) {
  reviewOrder.value = order;
  reviewRating.value = 5;
  reviewText.value = '';
  showReview.value = true;
}

function submitReview() {
  if (!reviewRating.value) {
    showToast('请选择评分');
    return;
  }
  showReview.value = false;
  showToast('评价已提交，感谢您的反馈');
}
</script>

<style scoped>
.order-status-flow-v2 {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: var(--bg);
  margin: 0 12px;
  border-radius: 8px;
}

.flow-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.flow-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--border);
  transition: background 0.3s;
}

.flow-step.active .flow-dot {
  background: var(--accent);
}

.flow-step span {
  font-size: 10px;
  color: var(--text-light);
  white-space: nowrap;
}

.flow-step.active span {
  color: var(--accent);
  font-weight: 500;
}

.flow-line {
  flex: 1;
  height: 2px;
  background: var(--border);
  margin: 0 2px;
  margin-bottom: 16px;
  transition: background 0.3s;
}

.flow-line.active {
  background: var(--accent);
}

.action-btn-v2 {
  padding: 6px 14px;
  border-radius: 16px;
  font-size: 13px;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
}

.action-btn-v2.primary {
  border: none;
  background: var(--accent);
  color: #fff;
}

.action-btn-v2.danger {
  border-color: #FF4D4F;
  color: #FF4D4F;
}
</style>
