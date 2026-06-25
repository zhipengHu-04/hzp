import { defineStore } from 'pinia';
import { mockApi } from '../api/mock';

const ADDR_PREFIX = 'elm_addr_';

function getAddrKey() {
  try {
    const user = JSON.parse(localStorage.getItem('user'));
    const userId = user?.userId || 'guest';
    return ADDR_PREFIX + userId;
  } catch { return ADDR_PREFIX + 'guest'; }
}

function loadAddressSelection() {
  try { return JSON.parse(localStorage.getItem(getAddrKey())); } catch { return null; }
}

function saveAddressSelection(id) {
  localStorage.setItem(getAddrKey(), JSON.stringify(id));
}

export const useAddressStore = defineStore('address', {
  state: () => ({
    list: [],
    selectedId: loadAddressSelection()
  }),
  getters: {
    selectedAddress: (state) => state.list.find((item) => item.id === state.selectedId) || state.list.find((item) => item.isDefault) || state.list[0]
  },
  actions: {
    async load() {
      this.list = await mockApi.listAddresses();
      if (!this.selectedId && this.list[0]) {
        this.selectedId = this.list.find((item) => item.isDefault)?.id || this.list[0].id;
        saveAddressSelection(this.selectedId);
      }
    },
    select(id) {
      this.selectedId = Number(id);
      saveAddressSelection(this.selectedId);
    },
    async save(address) {
      await mockApi.saveAddress(address);
      await this.load();
    },
    async update(address) {
      await mockApi.updateAddress(address);
      await this.load();
    },
    async remove(id) {
      await mockApi.removeAddress(id);
      await this.load();
    },
    switchUser() {
      this.selectedId = loadAddressSelection();
    }
  }
});
