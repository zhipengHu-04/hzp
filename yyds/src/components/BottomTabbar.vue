<template>
  <nav class="bottom-nav-v2">
    <router-link to="/" class="nav-item-v2" :class="{ active: $route.path === '/' }">
      <i class="fas fa-home"></i>
      <span>首页</span>
    </router-link>
    <router-link to="/orderList" class="nav-item-v2" :class="{ active: $route.path === '/orderList' }">
      <i class="fas fa-file-alt"></i>
      <span>订单</span>
    </router-link>
    <button class="nav-center-v2" @click="goCart">
      <i class="fas fa-shopping-cart"></i>
      <span class="cart-badge" v-if="cart.totalCount > 0">{{ cart.totalCount }}</span>
    </button>
    <router-link to="/favorites" class="nav-item-v2" :class="{ active: $route.path === '/favorites' }">
      <i class="fas fa-heart"></i>
      <span>收藏</span>
    </router-link>
    <router-link to="/profile" class="nav-item-v2" :class="{ active: $route.path === '/profile' }">
      <i class="fas fa-user"></i>
      <span>我的</span>
    </router-link>
  </nav>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useCartStore } from '../stores/cart';

const router = useRouter();
const cart = useCartStore();

function goCart() {
  router.push('/cart');
}
</script>

<style scoped>
.nav-center-v2 {
  position: relative;
}

.cart-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 18px;
  height: 18px;
  border-radius: 9px;
  background: var(--accent);
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
}
</style>
