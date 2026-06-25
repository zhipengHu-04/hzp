import { defineStore } from 'pinia';
import { mockApi } from '../api/mock';
import { useCouponStore } from './coupon';

export const useOrderStore = defineStore('order', {
  state: () => ({
    list: [],
    currentOrder: null
  }),
  actions: {
    async load() {
      try {
        this.list = await mockApi.listOrders();
      } catch { this.list = []; }
    },
    async create(order) {
      try {
        this.currentOrder = await mockApi.createOrder(order);
        if (order.couponId && this.currentOrder) {
          const coupon = useCouponStore();
          coupon.use(order.couponId);
        }
      } catch { this.currentOrder = null; }
      await this.load();
      return this.currentOrder;
    },
    async pay(orderId) {
      try {
        this.currentOrder = await mockApi.payOrder(orderId);
      } catch { this.currentOrder = null; }
      await this.load();
      return this.currentOrder;
    },
    async advance(orderId) {
      try {
        this.currentOrder = await mockApi.advanceOrder(orderId);
      } catch { this.currentOrder = null; }
      await this.load();
      return this.currentOrder;
    },
    async cancel(orderId) {
      try {
        this.currentOrder = await mockApi.cancelOrder(orderId);
      } catch { this.currentOrder = null; }
      await this.load();
      return this.currentOrder;
    },
    async remove(orderId) {
      try {
        await mockApi.removeOrder(orderId);
      } catch {}
      await this.load();
    }
  }
});
