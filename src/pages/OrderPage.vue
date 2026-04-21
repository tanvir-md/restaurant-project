<template>
  <q-page class="q-pa-md flex flex-center custom-bg">
    <q-card class="pos-container">
      
      <q-card-section class="row items-center q-pb-none">
        <div class="text-h4 text-weight-bold text-grey-9">Place New Order</div>
        <q-space />
        <q-btn flat round icon="arrow_back" color="grey-8" @click="$router.push('/items')" />
      </q-card-section>

      <q-card-section class="row q-col-gutter-lg">
        <div class="col-12 col-md-7">
          <div class="text-subtitle1 text-grey-7 q-mb-md">Available Menu Items</div>
          <div class="row q-col-gutter-sm">
            <div v-for="(item, index) in menuItems" :key="index" class="col-6 col-sm-4">
              <div class="menu-item-box" @click="addToOrder(item)">
                <div class="text-weight-bold text-grey-9">{{ item.name }}</div>
                <div class="text-primary text-weight-bold">৳ {{ item.price }}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-12 col-md-5">
          <div class="checkout-panel">
            <div class="text-subtitle1 text-grey-7 q-mb-md">Order Details</div>
            
            <q-list separator class="q-mb-md">
              <q-item v-for="(item, index) in selectedItems" :key="index" class="q-px-none">
                <q-item-section>
                  <q-item-label class="text-grey-9">{{ item.name }}</q-item-label>
                </q-item-section>
                <q-item-section side>
                  <q-item-label class="text-weight-bold text-grey-9">৳ {{ item.price }}</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>

            <div v-if="selectedItems.length === 0" class="text-center q-py-lg text-grey-5">
              No items selected
            </div>

            <div class="total-bar">
              <span class="text-grey-9">Total Amount</span>
              <span class="text-h5 text-weight-bold text-grey-9">৳ {{ totalAmount }}</span>
            </div>

            <div class="q-mt-lg">
              <q-input v-model="formData.customerName" label="Customer Name" outlined class="q-mb-sm" />
              <div class="row q-col-gutter-sm">
                <q-input v-model="formData.tableNumber" label="Table" outlined class="col-6" />
                <q-input v-model="formData.seatNumber" label="Seat" outlined class="col-6" />
              </div>
            </div>

            <q-btn unelevated color="black" label="CONFIRM & PRINT" class="full-width q-mt-lg q-py-md text-weight-bold" @click="submitOrder" />
          </div>
        </div>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { Notify } from 'quasar';

const router = useRouter();
const menuItems = ref([]);
const selectedItems = ref([]);
const formData = ref({ customerName: '', phone: '', tableNumber: '', seatNumber: '' });

onMounted(() => {
  const saved = localStorage.getItem('restaurantItems');
  if (saved) menuItems.value = JSON.parse(saved);
});

const addToOrder = (item) => {
  selectedItems.value.push(item);
  Notify.create({ message: `${item.name} added!`, color: 'positive', position: 'top-right' });
};

const totalAmount = computed(() => {
  return selectedItems.value.reduce((sum, item) => sum + parseFloat(item.price || 0), 0);
});

const submitOrder = () => {
  if (selectedItems.value.length === 0) {
    Notify.create({ message: 'Select at least one item!', color: 'negative' });
    return;
  }
  if (!formData.value.customerName || formData.value.customerName.trim() === '') {
    Notify.create({ message: 'Customer Name is required!', color: 'negative' });
    return;
  }
  const orderData = { ...formData.value, items: selectedItems.value, total: totalAmount.value, timestamp: new Date().getTime() };
  localStorage.setItem('currentOrder', JSON.stringify(orderData));
  Notify.create({ message: 'Order Successful!', color: 'positive' });
  router.push('/invoice');
};
</script>

<style scoped>
.custom-bg {
  background-image: url('~assets/back1.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  min-height: 100vh;
}

/* Updated Soft White Container Style */
.pos-container {
  width: 100%;
  max-width: 900px;
  background: rgba(255, 255, 255, 0.92); /* Soft White effect */
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1); /* Soft shadow for depth */
  backdrop-filter: blur(4px); /* Subtle blur */
}

.menu-item-box {
  padding: 15px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  cursor: pointer;
  transition: 0.2s;
}

.menu-item-box:hover {
  background: rgba(255, 255, 255, 0.8);
  border-color: #000;
}

.checkout-panel {
  background: rgba(255, 255, 255, 0.5); /* Semi-transparent checkout area */
  padding: 20px;
  border-radius: 8px;
  border: 1px solid rgba(0,0,0,0.05);
}

.total-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-top: 2px dashed #ddd;
}
</style>