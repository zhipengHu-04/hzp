<template>
  <main class="page">
    <div class="page-header-v2">
      <button class="back-btn" @click="goBack"><i class="fas fa-chevron-left"></i></button>
      <div class="page-title-v2">选择收货地址</div>
    </div>

    <div class="content" style="padding-top: 12px;">
      <div
        v-for="address in addressStore.list"
        :key="address.id"
        class="card"
        style="display: flex; align-items: center; gap: 12px; cursor: pointer; margin-bottom: 12px; padding: 14px;"
        @click="select(address.id)"
      >
        <div style="flex-shrink: 0; width: 40px; height: 40px; border-radius: 50%; background: var(--accent-light); color: var(--accent); display: flex; align-items: center; justify-content: center; font-size: 16px;">
          <i class="fas fa-map-marker-alt"></i>
        </div>
        <div style="flex: 1; min-width: 0;">
          <div style="font-weight: 600; margin-bottom: 4px; font-size: 15px;">
            {{ address.name }} <span style="color: var(--text-secondary); font-size: 13px; font-weight: 400;">{{ address.tel }}</span>
          </div>
          <div style="font-size: 13px; color: var(--text-secondary); line-height: 1.4;">{{ address.area }} {{ address.detail }}</div>
        </div>
        <div style="flex-shrink: 0; display: flex; align-items: center; gap: 8px;">
          <span v-if="addressStore.selectedId === address.id" style="font-size: 12px; color: var(--accent); background: var(--accent-light); padding: 4px 10px; border-radius: 12px; font-weight: 600;">
            <i class="fas fa-check" style="font-size: 9px; margin-right: 2px;"></i>已选
          </span>
          <span v-else style="font-size: 12px; color: var(--text-light); border: 1px solid var(--border); padding: 4px 10px; border-radius: 12px;">选择</span>
          <button style="font-size: 13px; color: var(--text-light); border: none; background: none; padding: 4px 8px;" @click.stop="$router.push(`/editUserAddress/${address.id}`)">
            <i class="fas fa-edit"></i>
          </button>
        </div>
      </div>

      <div v-if="!addressStore.list.length" class="empty-state">
        <i class="fas fa-map-marker-alt"></i>
        <p>暂无地址</p>
      </div>

      <div style="margin-top: 20px;">
        <button class="btn-primary-v2" style="background: var(--card); color: var(--primary); border: 1px solid var(--border);" @click="$router.push('/addUserAddress')">
          <i class="fas fa-plus" style="margin-right: 6px;"></i>新增地址
        </button>
      </div>
    </div>

    <!-- 底部确认按钮（当从订单页来时） -->
    <div v-if="fromOrders" class="submit-bar-v2" style="position: fixed; bottom: 0; left: 0; right: 0; margin: 0 auto; max-width: 480px; width: 100%;">
      <div class="total-price" style="font-size: 14px; color: var(--text-secondary);">
        {{ addressStore.selectedAddress?.name || '未选择' }} {{ addressStore.selectedAddress?.tel || '' }}
      </div>
      <button class="cart-btn-v2" @click="confirm">确认选择</button>
    </div>

    <BottomTabbar v-else />
  </main>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { showToast } from 'vant';
import { useAddressStore } from '../stores/address';
import BottomTabbar from '../components/BottomTabbar.vue';

const route = useRoute();
const router = useRouter();
const addressStore = useAddressStore();
const fromOrders = route.query.from === 'orders';

onMounted(() => addressStore.load());

function select(id) {
  addressStore.select(id);
  showToast('已选择地址');
}

function confirm() {
  if (!addressStore.selectedAddress) {
    showToast('请先选择一个地址');
    return;
  }
  router.back();
}

function goBack() {
  router.back();
}
</script>
