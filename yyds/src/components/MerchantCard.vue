<template>
  <article class="business-item" @click="$router.push(`/businessInfo/${merchant.id}`)">
    <div style="position: relative; flex-shrink: 0;">
      <img :src="merchant.image" class="business-img" :alt="merchant.name" loading="lazy">
      <button
        style="position: absolute; top: -6px; right: -6px; width: 28px; height: 28px; border-radius: 50%; border: none; background: var(--card); box-shadow: 0 2px 8px rgba(0,0,0,0.1); display: flex; align-items: center; justify-content: center; font-size: 13px; z-index: 2;"
        @click.stop="favorites.toggle(merchant.id)"
      >
        <i class="fas fa-heart" :style="{ color: favorites.isFavorite(merchant.id) ? '#FF6B6B' : '#ddd' }"></i>
      </button>
    </div>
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
        <span v-for="tag in merchant.tags.slice(0, 1)" :key="tag" class="tag tag-accent">{{ tag }}</span>
      </div>
      <div class="business-price">
        <span class="delivery-info">{{ merchant.distance }} km</span>
        <span class="price"><em>¥</em>{{ merchant.minOrder }}<em>起</em></span>
      </div>
    </div>
  </article>
</template>

<script setup>
import { useFavoritesStore } from '../stores/favorites';

const favorites = useFavoritesStore();

defineProps({
  merchant: { type: Object, required: true }
});
</script>
