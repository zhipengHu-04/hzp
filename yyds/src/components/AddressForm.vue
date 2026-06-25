<template>
  <van-form class="address-form" @submit="submit">
    <van-field v-model="form.name" label="联系人" placeholder="姓名" />
    <van-field v-model="form.tel" label="手机号" placeholder="联系电话" />
    <van-field v-model="form.area" label="区域" placeholder="学校东门 / 当前校区" />
    <van-field v-model="form.detail" label="详细地址" placeholder="宿舍楼、取餐点等" />
    <van-cell title="设为默认地址">
      <template #right-icon>
        <van-switch v-model="form.isDefault" size="22" />
      </template>
    </van-cell>
    <div class="form-actions">
      <van-button block round type="primary" native-type="submit">{{ submitText }}</van-button>
      <van-button v-if="initial" block round plain type="danger" native-type="button" @click="$emit('remove')">删除地址</van-button>
    </div>
  </van-form>
</template>

<script setup>
import { reactive, watch } from 'vue';
import { showToast } from 'vant';

const props = defineProps({
  initial: { type: Object, default: null },
  submitText: { type: String, default: '保存' }
});
const emit = defineEmits(['submit', 'remove']);
const form = reactive({ name: '', tel: '', area: '', detail: '', isDefault: false });

watch(
  () => props.initial,
  (value) => {
    if (value) Object.assign(form, value);
  },
  { immediate: true }
);

function submit() {
  if (!form.name || !form.tel || !form.area || !form.detail) {
    showToast('请完整填写地址');
    return;
  }
  if (!/^1[3-9]\d{9}$/.test(form.tel)) {
    showToast('请输入正确的手机号');
    return;
  }
  emit('submit', { ...form });
}
</script>

<style scoped>
.address-form {
  padding: 16px;
}

.form-actions {
  display: grid;
  gap: 10px;
  margin-top: 18px;
}
</style>
