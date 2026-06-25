<template>
  <article class="food-item-v2">
    <img :src="food.image" class="food-img-v2" :alt="food.name" loading="lazy">
    <div class="food-info-v2">
      <div class="food-name-v2">{{ food.name }}</div>
      <div class="food-desc-v2">{{ food.desc }}</div>
      <div class="food-sales-v2">月售 {{ food.sales }} | 好评率 {{ food.praise }}%</div>
      <div class="food-price-row-v2">
        <div class="food-price-v2"><em>¥</em>{{ food.price }}</div>
        <div class="quantity-control-v2">
          <button class="qty-minus-v2" v-if="count > 0" @click="$emit('decrease', food.id)">
            <i class="fas fa-minus"></i>
          </button>
          <span class="qty-num-v2" v-if="count > 0">{{ count }}</span>
          <button class="qty-plus-v2" @click="$emit('add', food)">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup>
defineProps({
  food: { type: Object, required: true },
  count: { type: Number, default: 0 }
});
defineEmits(['add', 'decrease']);
</script>
