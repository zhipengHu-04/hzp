<template>
  <div class="cart-bar-v2">
    <div class="cart-icon-wrap-v2">
      <i class="fas fa-shopping-cart"></i>
      <div class="cart-badge-v2" v-if="count > 0">{{ count }}</div>
    </div>
    <div class="cart-info-v2">
      <div class="cart-price-v2">¥{{ totals.goodsTotal.toFixed(2) }}</div>
      <div class="cart-note-v2" v-if="count === 0">未选择商品</div>
      <div class="cart-note-v2" v-else-if="minOrder > 0 && totals.goodsTotal < minOrder">
        还差 ¥{{ (minOrder - totals.goodsTotal).toFixed(2) }}起送
      </div>
      <div class="cart-note-v2" v-else>另需配送费 ¥{{ totals.deliveryFee.toFixed(2) }}</div>
    </div>
    <button
      class="cart-btn-v2"
      :class="{ disabled: !count || (minOrder > 0 && totals.goodsTotal < minOrder) }"
      @click="handleClick"
    >{{ count > 0 ? '去结算' : '请先选购' }}</button>
  </div>
</template>

<script setup>
import { showToast } from 'vant';

const props = defineProps({
  count: { type: Number, required: true },
  totals: { type: Object, required: true },
  minOrder: { type: Number, default: 0 }
});
const emit = defineEmits(['checkout']);

function handleClick() {
  if (!props.count) {
    showToast('请先选择商品');
    return;
  }
  if (props.minOrder > 0 && props.totals.goodsTotal < props.minOrder) {
    showToast(`还差 ¥${(props.minOrder - props.totals.goodsTotal).toFixed(2)} 起送`);
    return;
  }
  emit('checkout');
}
</script>
