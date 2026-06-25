<template>
  <main class="page-tight">
    <van-nav-bar title="编辑地址" left-arrow @click-left="$router.back()" />
    <AddressForm v-if="address" :initial="address" submit-text="保存修改" @submit="save" @remove="remove" />
  </main>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { showToast } from 'vant';
import { useAddressStore } from '../stores/address';
import AddressForm from '../components/AddressForm.vue';

const route = useRoute();
const router = useRouter();
const addressStore = useAddressStore();
const address = computed(() => addressStore.list.find((item) => item.id === Number(route.params.addressId)));

onMounted(() => addressStore.load());

async function save(payload) {
  await addressStore.update({ ...payload, id: Number(route.params.addressId) });
  showToast('已更新');
  router.replace('/userAddress');
}

async function remove() {
  await addressStore.remove(route.params.addressId);
  showToast('已删除');
  router.replace('/userAddress');
}
</script>
