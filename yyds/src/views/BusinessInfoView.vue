<template>
  <main class="page page-cart">
    <div class="business-header-v2">
      <div class="business-header-overlay"></div>
      <button class="back-btn-v2" @click="$router.replace('/')"><i class="fas fa-chevron-left"></i></button>
      <button
        class="back-btn-v2"
        style="left: auto; right: 16px; background: rgba(255,255,255,0.25); backdrop-filter: blur(8px);"
        @click="favorites.toggle(merchant?.id)"
      >
        <i class="fas fa-heart" :style="{ color: favorites.isFavorite(merchant?.id) ? '#FF6B6B' : '#fff', fontSize: '18px' }"></i>
      </button>
      <div class="business-header-info">
        <img :src="merchant?.image || ''" class="business-header-img" :alt="merchant?.name">
        <div class="business-header-text">
          <div class="name">{{ merchant?.name }}</div>
          <div class="meta">
            <span><i class="fas fa-star" style="font-size: 9px; color: var(--gold);"></i> {{ merchant?.rating }}</span>
            <span>月售{{ merchant?.monthlySales }}+</span>
            <span>{{ merchant?.deliveryTime }}min</span>
          </div>
        </div>
      </div>
    </div>

    <div class="notice-bar-v2">
      <i class="fas fa-bullhorn"></i>
      <span>{{ merchant?.announcement || '欢迎光临！' }}</span>
    </div>

    <div class="menu-container-v2">
      <div class="menu-sidebar-v2">
        <button
          v-for="group in foodGroups"
          :key="group.name"
          class="menu-sidebar-item-v2"
          :class="{ active: activeGroup === group.name }"
          @click="scrollToGroup(group.name)"
        >{{ group.name }}</button>
      </div>
      <div class="menu-content-v2" ref="menuContentRef" @scroll="onMenuScroll">
        <div v-for="group in foodGroups" :key="group.name">
          <div class="menu-section-title-v2" :ref="(el) => setGroupRef(group.name, el)">{{ group.name }}</div>
          <div v-for="food in group.items" :key="food.id" class="food-item-v2">
            <img :src="food.image" class="food-img-v2" :alt="food.name" loading="lazy">
            <div class="food-info-v2">
              <div class="food-name-v2">{{ food.name }}</div>
              <div class="food-desc-v2">{{ food.desc }}</div>
              <div class="food-sales-v2">月售 {{ food.sales }} | 好评率 {{ food.praise }}%</div>
               <div class="food-price-row-v2">
                  <div class="food-price-v2"><em>¥</em>{{ food.price }}</div>
                    <div class="food-actions-v2">
                      <Transition name="qty-fade">
                        <div class="quantity-control-v2" v-if="getCount(food.id) > 0">
                          <button class="qty-minus-v2" @click="cart.decreaseFood(merchant?.id, food.id)">
                            <i class="fas fa-minus"></i>
                          </button>
                          <span class="qty-num-v2">{{ getCount(food.id) }}</span>
                        </div>
                      </Transition>
                      <button class="qty-plus-v2" @click="addToCart(food)">
                        <i class="fas fa-plus"></i>
                      </button>
                    </div>
                </div>
              </div>
            </div>
        </div>
      </div>
    </div>

    <CartBar v-if="merchant" :count="merchantCount" :totals="merchantTotals" :min-order="merchant.starPrice || merchant.minOrder || 0" @checkout="checkout" />
  </main>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { showToast } from 'vant';
import { mockApi } from '../api/mock';
import { useCartStore } from '../stores/cart';
import { useFavoritesStore } from '../stores/favorites';
import { useFootprintStore } from '../stores/footprint';
import CartBar from '../components/CartBar.vue';

const route = useRoute();
const router = useRouter();
const cart = useCartStore();
const favorites = useFavoritesStore();
const footprint = useFootprintStore();
const merchant = ref(null);
const foods = ref([]);
const activeGroup = ref('热销');
const menuContentRef = ref(null);
const groupRefs = {};

function setGroupRef(name, el) {
  if (el) groupRefs[name] = el;
}

function onMenuScroll() {
  const el = menuContentRef.value;
  if (!el) return;
  const scrollTop = el.scrollTop + 60;
  let current = foodGroups.value[0]?.name;
  for (const group of foodGroups.value) {
    const refEl = groupRefs[group.name];
    if (!refEl) continue;
    const top = refEl.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop;
    if (top <= scrollTop) current = group.name;
  }
  activeGroup.value = current;
}

function scrollToGroup(name) {
  activeGroup.value = name;
  const refEl = groupRefs[name];
  const container = menuContentRef.value;
  if (!refEl || !container) return;
  const top = refEl.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop;
  container.scrollTo({ top: top - 10, behavior: 'smooth' });
}

const foodGroups = computed(() => {
  const groups = new Map();
  foods.value.forEach((food) => {
    if (!groups.has(food.category)) groups.set(food.category, []);
    groups.get(food.category).push(food);
  });
  return [...groups.entries()].map(([name, items]) => ({ name, items }));
});

function getCount(foodId) {
  return cart.getFoodCount(merchant.value?.id, foodId);
}

const merchantCount = computed(() => cart.getMerchantCount(merchant.value?.id));
const merchantTotals = computed(() => cart.getMerchantTotals(merchant.value?.id));

function addToCart(food) {
  cart.addFood(merchant.value, food);
  showToast('已加入购物车');
}

onMounted(async () => {
  merchant.value = await mockApi.getMerchant(route.params.businessId);
  foods.value = await mockApi.listFoods(route.params.businessId);
  if (merchant.value) {
    footprint.record(merchant.value.id);
  }
  if (foodGroups.value.length) activeGroup.value = foodGroups.value[0].name;
});

watch(() => route.params.businessId, async (id) => {
  merchant.value = await mockApi.getMerchant(id);
  foods.value = await mockApi.listFoods(id);
  if (merchant.value) {
    footprint.record(merchant.value.id);
  }
  if (foodGroups.value.length) activeGroup.value = foodGroups.value[0].name;
});

function checkout() {
  if (!merchantCount.value) {
    showToast('请先选择商品');
    return;
  }
  const items = cart.getMerchantItems(merchant.value.id);
  const payload = encodeURIComponent(JSON.stringify([{
    merchantInfo: cart.merchants[merchant.value.id].merchantInfo,
    items
  }]));
  router.push(`/orders?merchants=${payload}`);
}
</script>

<style scoped>
.menu-content-v2 { min-height: 0; height: calc(100vh - 320px); }
.food-actions-v2 { display: flex; align-items: center; gap: 6px; }

.quantity-control-v2 {
  display: flex;
  align-items: center;
  gap: 4px;
}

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
  box-shadow: 0 2px 6px rgba(255, 107, 53, 0.4);
}

.qty-fade-enter-active {
  transition: all 0.25s cubic-bezier(0.32, 0.72, 0, 1);
}
.qty-fade-leave-active {
  transition: all 0.2s ease-in;
}
.qty-fade-enter-from, .qty-fade-leave-to {
  opacity: 0;
  transform: scale(0.5) translateX(8px);
}
</style>
