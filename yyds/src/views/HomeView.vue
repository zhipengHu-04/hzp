<template>
  <main class="page">
    <div class="hero-banner">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="hero-title">美食探索</div>
        <router-link to="/profile">
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" class="hero-avatar" alt="头像">
        </router-link>
      </div>
    </div>

    <div class="search-wrap">
      <div class="search-bar-v2" @click="showSearch = true">
        <i class="fas fa-search"></i>
        <span v-if="!keyword">搜索商家、美食名称</span>
        <span v-else style="color: var(--text);">{{ keyword }}</span>
      </div>
    </div>

    <!-- 搜索弹窗（在 .page 内部，宽度受 max-width 限制） -->
    <div v-if="showSearch" style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; z-index: 500; background: var(--bg); overflow-y: auto; padding: 16px; animation: fadeUp 0.3s ease-out;">
      <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 16px;">
        <div class="search-bar-v2" style="flex: 1; margin: 0;" @click.stop>
          <i class="fas fa-search"></i>
          <input v-model="keyword" type="text" placeholder="搜索商家、美食名称" style="border: none; background: none; outline: none; flex: 1; font-size: 14px; color: var(--text);" @keyup.enter="doSearch">
        </div>
        <button style="font-size: 14px; color: var(--text-secondary); border: none; background: none; padding: 8px; white-space: nowrap;" @click="showSearch = false; keyword = ''">取消</button>
      </div>
      <div v-if="searchResults.length" class="business-list" style="padding: 0;">
        <MerchantCard v-for="merchant in searchResults" :key="merchant.id" :merchant="merchant" />
      </div>
      <div v-else-if="keyword.trim()" class="empty-state" style="padding: 40px 20px;">
        <i class="fas fa-search" style="font-size: 40px; opacity: 0.3; display: block; margin-bottom: 12px;"></i>
        <p>未找到相关商家</p>
      </div>
    </div>

    <div class="tag-scroll" style="margin-top: 6px;" ref="tagScrollRef" @mouseenter="tagHover = true" @mouseleave="tagHover = false" @mousemove="onTagScroll">
      <button
        v-for="cat in categories"
        :key="cat.id"
        class="tag-pill"
        :class="{ active: activeCategory === cat.id }"
        @click="activeCategory = cat.id; openCategory(cat.id)"
      >{{ cat.name }}</button>
    </div>

    <div class="section-header">
      <h2>热门推荐</h2>
      <a href="#" @click.prevent="$router.push('/businessList')">查看全部 <i class="fas fa-chevron-right" style="font-size: 10px;"></i></a>
    </div>
    <div class="card-scroll" ref="cardScrollRef" @mouseenter="hoverActive = true" @mouseleave="hoverActive = false" @mousemove="onHoverScroll" @click="onCardClick">
      <div v-for="m in merchants.slice(0, 4)" :key="m.id" class="food-card" :data-id="m.id">
        <div class="food-card-img-wrap">
          <img :src="m.image" :alt="m.name" loading="lazy">
          <button class="food-card-add" @click.stop="favorites.toggle(m.id)">
            <i class="fas fa-heart" :style="{ color: favorites.isFavorite(m.id) ? '#FF6B6B' : '#fff', fontSize: '12px' }"></i>
          </button>
        </div>
        <div class="food-card-info">
          <div class="food-card-name">{{ m.name }}</div>
          <div class="food-card-rating">
            <i class="fas fa-star" style="color: var(--gold); font-size: 10px;"></i> {{ m.rating }}
            <span style="color: var(--text-light); font-size: 11px;">({{ m.monthlySales }}+)</span>
          </div>
          <div class="food-card-meta">
            <span>{{ m.deliveryTime }} min</span>
            <span class="food-card-price">¥{{ m.minOrder }} 起</span>
          </div>
        </div>
      </div>
    </div>

    <div class="section-header">
      <h2>限时活动</h2>
      <a href="#" @click.prevent="$router.push('/businessList')">更多 <i class="fas fa-chevron-right" style="font-size: 10px;"></i></a>
    </div>
    <div class="promo-card" ref="promoScrollRef" @mouseenter="promoHover = true" @mouseleave="promoHover = false" @mousemove="onPromoScroll">
      <div class="promo-item" @click="showPromo('新店特惠', '首单立减 5 元，新用户专享，每人限用一次。')">
        <div class="promo-item-title">新店特惠</div>
        <div class="promo-item-sub">首单减5元</div>
      </div>
      <div class="promo-item" @click="showPromo('免配送费', '订单满 20 元即可享受免配送费优惠，上不封顶。')">
        <div class="promo-item-title">免配送</div>
        <div class="promo-item-sub">满20可用</div>
      </div>
      <div class="promo-item" @click="showPromo('满减活动', '满 30 减 8 元，满 50 减 15 元，满 80 减 25 元。')">
        <div class="promo-item-title">满减活动</div>
        <div class="promo-item-sub">满30减8</div>
      </div>
      <div class="promo-item" @click="showPromo('会员日', '每周三会员日，全场商品享 8 折优惠。')">
        <div class="promo-item-title">会员日</div>
        <div class="promo-item-sub">全场8折</div>
      </div>
    </div>

    <div class="section-header">
      <h2>附近商家</h2>
      <a href="#" @click.prevent="$router.push('/businessList')">筛选 <i class="fas fa-sliders-h" style="font-size: 10px;"></i></a>
    </div>
    <div class="business-list">
      <MerchantCard v-for="merchant in filteredMerchants" :key="merchant.id" :merchant="merchant" />
    </div>

    <BottomTabbar />
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { showDialog, showToast } from 'vant';
import { mockApi } from '../api/mock';
import { useFavoritesStore } from '../stores/favorites';
import BottomTabbar from '../components/BottomTabbar.vue';
import MerchantCard from '../components/MerchantCard.vue';

const router = useRouter();
const favorites = useFavoritesStore();
const keyword = ref('');
const showSearch = ref(false);
const categories = ref([]);
const merchants = ref([]);
const foods = ref([]);
const activeCategory = ref(null);

const cardScrollRef = ref(null);
const hoverActive = ref(false);
const tagScrollRef = ref(null);
const tagHover = ref(false);
const promoScrollRef = ref(null);
const promoHover = ref(false);

function scrollByRatio(el, e) {
  const rect = el.getBoundingClientRect();
  const ratio = (e.clientX - rect.left) / rect.width;
  const maxScroll = el.scrollWidth - rect.width;
  el.scrollLeft = Math.round(ratio * maxScroll);
}

function onHoverScroll(e) {
  if (!hoverActive.value || !cardScrollRef.value) return;
  scrollByRatio(cardScrollRef.value, e);
}

function onTagScroll(e) {
  if (!tagHover.value || !tagScrollRef.value) return;
  scrollByRatio(tagScrollRef.value, e);
}

function onPromoScroll(e) {
  if (!promoHover.value || !promoScrollRef.value) return;
  scrollByRatio(promoScrollRef.value, e);
}

function onCardClick(e) {
  const card = e.target.closest('.food-card');
  if (!card) return;
  const id = card.dataset.id;
  if (id) router.push(`/businessInfo/${id}`);
}

const searchResults = computed(() => {
  const text = keyword.value.trim();
  if (!text) return [];
  const merchantIds = new Set();
  foods.value.forEach(f => {
    if (f.name.includes(text)) merchantIds.add(f.merchantId);
  });
  return merchants.value.filter((item) => item.name.includes(text) || merchantIds.has(item.id));
});

const filteredMerchants = computed(() => {
  const text = keyword.value.trim();
  if (!text) return merchants.value;
  const merchantIds = new Set();
  foods.value.forEach(f => {
    if (f.name.includes(text)) merchantIds.add(f.merchantId);
  });
  return merchants.value.filter((item) => item.name.includes(text) || merchantIds.has(item.id));
});

function doSearch() {
  if (!keyword.value.trim()) {
    showToast('请输入搜索关键词');
    return;
  }
  showSearch.value = false;
  router.push({ path: '/businessList', query: { keyword: keyword.value } });
}

function showPromo(title, content) {
  showDialog({ title, message: content, confirmButtonText: '知道了', confirmButtonColor: '#FF6B35' });
}

onMounted(async () => {
  categories.value = [{ id: null, name: '全部' }, ...(await mockApi.listCategories())];
  merchants.value = await mockApi.listMerchants();
  const allFoods = [];
  for (const m of merchants.value) {
    try {
      const mFoods = await mockApi.listFoods(m.id);
      allFoods.push(...mFoods);
    } catch {}
  }
  foods.value = allFoods;
});

function openCategory(categoryId) {
  if (categoryId) router.push({ path: '/businessList', query: { categoryId } });
}
</script>

<style scoped>
.card-scroll, .promo-card, .tag-scroll { cursor: pointer; scroll-snap-type: none; }
</style>
