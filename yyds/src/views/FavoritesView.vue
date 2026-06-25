<template>
  <main class="page">
    <div class="page-header-v2" style="border-bottom: none;">
      <div class="page-title-v2">我的收藏</div>
    </div>

    <div v-if="favoriteMerchants.length" class="business-list" style="padding: 0 16px;">
      <div v-for="merchant in favoriteMerchants" :key="merchant.id" class="business-item" style="position: relative;" @click="$router.push(`/businessInfo/${merchant.id}`)">
        <img :src="merchant.image" class="business-img" :alt="merchant.name" loading="lazy">
        <div class="business-info">
          <div class="business-name">{{ merchant.name }}</div>
          <div class="business-meta">
            <span class="rating"><i class="fas fa-star" style="font-size:9px;"></i> {{ merchant.rating }}</span>
            <span>月售{{ merchant.monthlySales }}+</span>
            <span>{{ merchant.deliveryTime }}分钟</span>
          </div>
          <div class="business-tags">
            <span class="tag">起送 ¥{{ merchant.minOrder }}</span>
            <span class="tag">配送 ¥{{ merchant.deliveryFee }}</span>
          </div>
          <div class="business-price">
            <span class="delivery-info">{{ merchant.distance }} km</span>
            <span class="price"><em>¥</em>{{ merchant.minOrder }}<em>起</em></span>
          </div>
        </div>
        <button
          style="position: absolute; top: 50%; right: 0; transform: translateY(-50%); width: 40px; height: 40px; border-radius: 50%; border: none; background: var(--bg); color: #FF6B6B; display: flex; align-items: center; justify-content: center; font-size: 18px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); z-index: 2; transition: all 0.2s ease;"
          @click.stop="favorites.toggle(merchant.id)"
        >
          <i class="fas fa-heart-broken"></i>
        </button>
      </div>
    </div>

    <div v-else class="empty-state" style="padding-top: 100px;">
      <div style="width: 100px; height: 100px; border-radius: 50%; background: var(--gold-light); display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; color: var(--gold); font-size: 40px; animation: float 3s ease-in-out infinite;">
        <i class="fas fa-heart" style="opacity: 0.6;"></i>
      </div>
      <p style="font-size: 16px; color: var(--text-secondary); margin-bottom: 8px;">暂无收藏商家</p>
      <p style="font-size: 13px; color: var(--text-light); margin-bottom: 24px;">点击商家卡片上的爱心图标即可收藏</p>
      <button class="btn-primary-v2" style="max-width: 200px; margin: 0 auto;" @click="$router.push('/')">去逛逛</button>
    </div>

    <BottomTabbar />
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { mockApi } from '../api/mock';
import { useFavoritesStore } from '../stores/favorites';
import BottomTabbar from '../components/BottomTabbar.vue';

const favorites = useFavoritesStore();
const merchants = ref([]);

const favoriteMerchants = computed(() => {
  return merchants.value.filter((m) => favorites.isFavorite(m.id));
});

onMounted(async () => {
  merchants.value = await mockApi.listMerchants();
});
</script>
