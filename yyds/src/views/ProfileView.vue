<template>
  <main class="page">
    <div class="profile-header-v2" @click="$router.push('/editProfile')" style="cursor: pointer;">
      <div class="profile-avatar-v2">
        <img v-if="/^https?:\/\//.test(userStore.currentUser?.userImg || '')" :src="userStore.currentUser?.userImg" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" @error="userStore.currentUser.userImg = '😊'">
        <span v-else>{{ userStore.currentUser?.userImg || userStore.currentUser?.userName?.slice(0, 1) || '用' }}</span>
      </div>
      <div class="profile-info-v2">
        <div class="profile-name-v2">{{ userStore.currentUser?.userName || '游客' }}</div>
        <div class="profile-phone-v2">{{ userStore.currentUser?.userId || '' }}</div>
      </div>
      <i class="fas fa-chevron-right" style="color:rgba(255,255,255,0.5);font-size:14px;margin-left:auto;"></i>
    </div>

    <div class="profile-stats-v2">
      <div class="stat-item-v2" @click="$router.push('/favorites')" style="cursor: pointer;">
        <div class="stat-value-v2">{{ favorites.count }}</div>
        <div class="stat-label-v2">收藏</div>
      </div>
      <div class="stat-item-v2" @click="showCoupons = true" style="cursor: pointer;">
        <div class="stat-value-v2">{{ coupon.available.length }}</div>
        <div class="stat-label-v2">红包</div>
      </div>
      <div class="stat-item-v2" @click="$router.push('/footprints')" style="cursor: pointer;">
        <div class="stat-value-v2">{{ footprint.count }}</div>
        <div class="stat-label-v2">足迹</div>
      </div>
    </div>

    <div class="card" style="margin-top:0;">
      <div class="section-title" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <span>我的订单</span>
        <router-link to="/orderList" style="font-size:13px;color:var(--text-light);">查看全部 <i class="fas fa-chevron-right" style="font-size:10px;"></i></router-link>
      </div>
      <div class="order-entry-grid">
        <router-link to="/orderList?tab=pending">
          <i class="fas fa-wallet" style="color:var(--accent);"></i>
          <span style="font-size:12px;">待支付</span>
          <span v-if="pendingCount" class="order-count-badge">{{ pendingCount }}</span>
        </router-link>
        <router-link to="/orderList?tab=accepted">
          <i class="fas fa-store" style="color:var(--gold);"></i>
          <span style="font-size:12px;">待接单</span>
          <span v-if="acceptedCount" class="order-count-badge">{{ acceptedCount }}</span>
        </router-link>
        <router-link to="/orderList?tab=making">
          <i class="fas fa-utensils" style="color:var(--warning);"></i>
          <span style="font-size:12px;">制作中</span>
          <span v-if="makingCount" class="order-count-badge">{{ makingCount }}</span>
        </router-link>
        <router-link to="/orderList?tab=completed">
          <i class="fas fa-comment-alt" style="color:var(--success);"></i>
          <span style="font-size:12px;">待评价</span>
          <span v-if="completedCount" class="order-count-badge">{{ completedCount }}</span>
        </router-link>
      </div>
    </div>

    <div class="menu-list-v2">
      <router-link to="/userAddress" class="menu-list-item-v2">
        <i class="fas fa-map-marker-alt" style="color:var(--accent);"></i>
        <span>收货地址</span>
        <i class="fas fa-chevron-right"></i>
      </router-link>
      <router-link to="/favorites" class="menu-list-item-v2">
        <i class="fas fa-heart" style="color:#FF6B6B;"></i>
        <span>我的收藏</span>
        <i class="fas fa-chevron-right"></i>
      </router-link>
      <div class="menu-list-item-v2" @click="showCoupons = true">
        <i class="fas fa-ticket-alt" style="color:var(--gold);"></i>
        <span>红包卡券</span>
        <i class="fas fa-chevron-right"></i>
      </div>
    </div>

    <div class="menu-list-v2">
      <router-link to="/helper?type=service" class="menu-list-item-v2">
        <i class="fas fa-headset" style="color:var(--primary);"></i>
        <span>客服中心</span>
        <i class="fas fa-chevron-right"></i>
      </router-link>
      <router-link to="/helper?type=privacy" class="menu-list-item-v2">
        <i class="fas fa-shield-alt" style="color:var(--success);"></i>
        <span>隐私设置</span>
        <i class="fas fa-chevron-right"></i>
      </router-link>
      <router-link to="/helper?type=about" class="menu-list-item-v2">
        <i class="fas fa-info-circle" style="color:var(--text-light);"></i>
        <span>关于我们</span>
        <i class="fas fa-chevron-right"></i>
      </router-link>
    </div>

    <!-- 红包卡券弹窗 -->
    <van-popup v-model:show="showCoupons" position="bottom" :style="{ height: '60%', maxWidth: '480px', margin: '0 auto', left: '0', right: '0' }" round>
      <div style="padding: 20px 16px;">
        <div style="font-weight: 700; font-size: 16px; margin-bottom: 16px; text-align: center;">我的红包</div>
        <div v-for="c in coupon.list" :key="c.id" class="card" style="display: flex; align-items: center; gap: 14px; padding: 16px; margin-bottom: 12px; opacity: c.used ? 0.6 : 1;">
          <div style="flex-shrink: 0; width: 60px; height: 60px; border-radius: 50%; background: var(--gold-light); display: flex; align-items: center; justify-content: center; color: var(--gold); font-size: 22px; position: relative;">
            <i class="fas fa-ticket-alt"></i>
            <div v-if="c.used" style="position: absolute; inset: 0; border-radius: 50%; background: rgba(0,0,0,0.15); display: flex; align-items: center; justify-content: center; font-size: 10px; color: #fff; font-weight: 700;">已用</div>
          </div>
          <div style="flex: 1; min-width: 0;">
            <div style="font-weight: 600; font-size: 15px; margin-bottom: 4px;">{{ c.name }}</div>
            <div style="font-size: 12px; color: var(--text-light);">{{ c.desc }}</div>
            <div style="font-size: 12px; color: var(--text-light); margin-top: 4px;">有效期至 {{ c.expire }}</div>
          </div>
          <div style="flex-shrink: 0; color: var(--accent); font-weight: 700; font-size: 18px;">¥{{ c.amount }}</div>
        </div>
      </div>
    </van-popup>

    <div style="padding:20px 16px;">
      <button class="btn-primary-v2" style="background:transparent;border:1px solid var(--border);color:var(--text-secondary);" @click="logout">退出登录</button>
    </div>

    <BottomTabbar />
  </main>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { showToast } from 'vant';
import { useUserStore } from '../stores/user';
import { useFavoritesStore } from '../stores/favorites';
import { useCouponStore } from '../stores/coupon';
import { useFootprintStore } from '../stores/footprint';
import { useOrderStore } from '../stores/order';
import BottomTabbar from '../components/BottomTabbar.vue';

const router = useRouter();
const userStore = useUserStore();
const favorites = useFavoritesStore();
const coupon = useCouponStore();
const footprint = useFootprintStore();
const orderStore = useOrderStore();
const showCoupons = ref(false);

const pendingCount = computed(() => orderStore.list.filter(o => o.status === '待支付').length);
const acceptedCount = computed(() => orderStore.list.filter(o => o.status === '待接单').length);
const makingCount = computed(() => orderStore.list.filter(o => o.status === '制作中').length);
const completedCount = computed(() => orderStore.list.filter(o => o.status === '已完成').length);

onMounted(() => orderStore.load());

function logout() {
  userStore.logout();
  router.replace('/login');
}
</script>

<style scoped>
.order-count-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 16px;
  height: 16px;
  border-radius: 8px;
  background: var(--accent);
  color: #fff;
  font-size: 10px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
}
</style>
