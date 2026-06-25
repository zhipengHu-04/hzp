<template>
  <main class="page">
    <div class="page-header-v2">
      <button class="back-btn" @click="$router.back()"><i class="fas fa-chevron-left"></i></button>
      <div class="page-title-v2">商家列表</div>
    </div>

    <div class="tab-bar-v2">
      <button class="tab-item-v2" :class="{ active: sortBy === 'rating' }" @click="sortBy = 'rating'">综合排序</button>
      <button class="tab-item-v2" :class="{ active: sortBy === 'sales' }" @click="sortBy = 'sales'">销量最高</button>
      <button class="tab-item-v2" :class="{ active: sortBy === 'distance' }" @click="sortBy = 'distance'">距离最近</button>
      <button class="tab-item-v2" @click="showFilter = true">筛选 <i class="fas fa-filter" style="font-size: 10px;"></i></button>
    </div>

    <van-popup v-model:show="showFilter" position="right" :style="{ width: '70%', height: '100%' }">
      <div style="padding: 20px 16px; height: 100%; background: var(--bg); display: flex; flex-direction: column;">
        <div style="font-weight: 700; font-size: 16px; margin-bottom: 20px;">筛选商家</div>
        <div style="margin-bottom: 20px;">
          <div style="font-size: 14px; font-weight: 600; margin-bottom: 10px;">起送价</div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button v-for="opt in filterOptions.minOrder" :key="opt.value" style="padding: 8px 14px; border-radius: 16px; border: 1px solid var(--border); background: var(--card); font-size: 13px; color: var(--text-secondary);" :style="filterMinOrder === opt.value ? { borderColor: 'var(--primary)', color: '#fff', background: 'var(--primary)' } : {}" @click="filterMinOrder = opt.value">{{ opt.label }}</button>
          </div>
        </div>
        <div style="margin-bottom: 20px;">
          <div style="font-size: 14px; font-weight: 600; margin-bottom: 10px;">配送费</div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button v-for="opt in filterOptions.deliveryFee" :key="opt.value" style="padding: 8px 14px; border-radius: 16px; border: 1px solid var(--border); background: var(--card); font-size: 13px; color: var(--text-secondary);" :style="filterDeliveryFee === opt.value ? { borderColor: 'var(--primary)', color: '#fff', background: 'var(--primary)' } : {}" @click="filterDeliveryFee = opt.value">{{ opt.label }}</button>
          </div>
        </div>
        <div style="margin-top: auto; display: flex; gap: 10px;">
          <button class="btn-primary-v2" style="flex: 1; background: transparent; border: 1px solid var(--border); color: var(--text-secondary);" @click="resetFilter">重置</button>
          <button class="btn-primary-v2" style="flex: 1;" @click="showFilter = false">完成</button>
        </div>
      </div>
    </van-popup>

    <div class="search-wrap" style="padding: 0 16px 10px; margin-top: 0;">
      <div class="search-bar-v2" @click.stop style="cursor: text;">
        <i class="fas fa-search"></i>
        <input v-model="keyword" type="text" placeholder="搜索商家名称" style="border: none; background: none; outline: none; flex: 1; font-size: 14px; color: var(--text);">
      </div>
    </div>

    <div class="business-list" style="padding-top: 10px;">
      <MerchantCard v-for="merchant in filteredMerchants" :key="merchant.id" :merchant="merchant" />
      <div v-if="!filteredMerchants.length" class="empty-state">
        <i class="fas fa-store-slash"></i>
        <p>暂无商家</p>
      </div>
    </div>
    <BottomTabbar />
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { showToast } from 'vant';
import { mockApi } from '../api/mock';
import MerchantCard from '../components/MerchantCard.vue';
import BottomTabbar from '../components/BottomTabbar.vue';

const route = useRoute();
const merchants = ref([]);
const keyword = ref(route.query.keyword || '');
const sortBy = ref('rating');
const showFilter = ref(false);
const filterMinOrder = ref(null);
const filterDeliveryFee = ref(null);

const filterOptions = {
  minOrder: [
    { value: null, label: '不限' },
    { value: 15, label: '¥15以下' },
    { value: 20, label: '¥20以下' }
  ],
  deliveryFee: [
    { value: null, label: '不限' },
    { value: 2, label: '¥2以下' },
    { value: 0, label: '免配送' }
  ]
};

const foods = ref([]);

const filteredMerchants = computed(() => {
  let list = [...merchants.value];
  const text = keyword.value.trim();
  if (text) {
    const merchantIds = new Set();
    foods.value.forEach(f => {
      if (f.name.includes(text)) merchantIds.add(f.merchantId);
    });
    list = list.filter((item) => item.name.includes(text) || merchantIds.has(item.id));
  }
  if (filterMinOrder.value !== null) list = list.filter((item) => item.minOrder <= filterMinOrder.value);
  if (filterDeliveryFee.value !== null) list = list.filter((item) => item.deliveryFee <= filterDeliveryFee.value);
  if (sortBy.value === 'rating') list.sort((a, b) => b.rating - a.rating);
  if (sortBy.value === 'sales') list.sort((a, b) => b.monthlySales - a.monthlySales);
  if (sortBy.value === 'distance') list.sort((a, b) => a.distance - b.distance);
  return list;
});

function resetFilter() {
  filterMinOrder.value = null;
  filterDeliveryFee.value = null;
}

onMounted(async () => {
  merchants.value = await mockApi.listMerchants(route.query.categoryId);
  const allFoods = [];
  for (const m of merchants.value) {
    try {
      const mFoods = await mockApi.listFoods(m.id);
      allFoods.push(...mFoods);
    } catch {}
  }
  foods.value = allFoods;
});
</script>
