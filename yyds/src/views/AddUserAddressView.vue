<template>
  <main class="page-tight">
    <van-nav-bar title="新增地址" left-arrow @click-left="$router.back()" />
    <AddressForm submit-text="保存地址" @submit="save" />
  </main>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { showToast } from 'vant';
import { useAddressStore } from '../stores/address';
import AddressForm from '../components/AddressForm.vue';

const router = useRouter();
const addressStore = useAddressStore();

async function save(address) {
  await addressStore.save(address);
  showToast('已保存');
  router.replace('/userAddress');
}
</script>
