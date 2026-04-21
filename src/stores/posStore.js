import { defineStore } from 'pinia';
export const usePosStore = defineStore('pos', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user')) || null,
    restaurant: JSON.parse(localStorage.getItem('restaurant')) || { name: '', address: '' },
    items: JSON.parse(localStorage.getItem('items')) || [],
    orders: JSON.parse(localStorage.getItem('orders')) || [],
  }),
  actions: {
    saveData() {
      localStorage.setItem('items', JSON.stringify(this.items));
      localStorage.setItem('orders', JSON.stringify(this.orders));
    }
  }
});