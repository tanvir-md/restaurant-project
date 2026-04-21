<template>
  <q-page class="q-pa-md flex flex-center custom-bg">
    <q-card class="pos-container">
      
      <q-card-section class="row items-center q-pb-none q-mb-md">
        <div class="text-h4 text-weight-bold text-grey-9">Invoice & Orders</div>
        <q-space />
        <q-btn flat round icon="arrow_back" color="grey-8" @click="$router.push('/orders')" />
      </q-card-section>

      <q-tabs v-model="tab" class="text-grey-7" align="left" indicator-color="black" active-color="black">
        <q-tab name="upcoming" icon="schedule" label="Upcoming" />
        <q-tab name="previous" icon="history" label="History" />
      </q-tabs>

      <q-separator class="q-mb-lg" />

      <q-tab-panels v-model="tab" animated class="bg-transparent">
        <q-tab-panel name="upcoming">
          <div v-if="upcomingOrders.length === 0" class="text-center q-pa-lg text-grey-6">
            <q-icon name="info" size="50px" />
            <div class="text-h6">No upcoming orders!</div>
          </div>
          
          <div class="row q-col-gutter-md">
            <div v-for="(order, index) in upcomingOrders" :key="index" class="col-12 col-md-6">
              <q-card flat bordered class="order-card">
                <q-card-section>
                  <div class="text-subtitle1 text-weight-bold text-grey-9">Order #{{ index + 1 }}</div>
                  <div class="text-caption text-grey-6">Customer: {{ order.customerName }}</div>
                </q-card-section>
                <q-card-section class="q-pt-none">
                  <div class="text-body1">Table: <span class="text-weight-bold">{{ order.tableNumber }}</span></div>
                  <div class="text-body1">Total: <span class="text-primary text-weight-bold">৳{{ order.total }}</span></div>
                </q-card-section>
                <q-card-actions align="right">
                  <q-btn flat color="primary" icon="visibility" label="View" @click="viewInvoice(order)" />
                  <q-btn flat color="primary" icon="print" label="Print" @click="printInvoice(order)" />
                </q-card-actions>
              </q-card>
            </div>
          </div>
        </q-tab-panel>

        <q-tab-panel name="previous">
          <div v-if="previousOrders.length === 0" class="text-center q-pa-lg text-grey-6">
            <q-icon name="history" size="50px" />
            <div class="text-h6">No history found.</div>
          </div>
          
          <q-list separator>
            <q-item v-for="(order, index) in previousOrders" :key="index" class="q-py-md">
              <q-item-section avatar>
                <q-icon color="grey-7" name="receipt_long" size="md" />
              </q-item-section>
              <q-item-section>
                <q-item-label class="text-weight-bold text-grey-9">{{ order.customerName }}</q-item-label>
                <q-item-label caption class="text-grey-6">Table: {{ order.tableNumber }} | Total: ৳{{ order.total }}</q-item-label>
              </q-item-section>
              <q-item-section side>
                <q-btn flat round color="primary" icon="visibility" @click="viewInvoice(order)" />
              </q-item-section>
            </q-item>
          </q-list>
        </q-tab-panel>
      </q-tab-panels>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';

const tab = ref('upcoming');
const allOrders = ref([]);

onMounted(() => {
  const currentOrder = localStorage.getItem('currentOrder');
  const existingOrders = JSON.parse(localStorage.getItem('allOrders') || '[]');

  if (currentOrder) {
    const parsedOrder = JSON.parse(currentOrder);
    parsedOrder.status = 'upcoming'; 
    existingOrders.push(parsedOrder);
    localStorage.setItem('allOrders', JSON.stringify(existingOrders));
    localStorage.removeItem('currentOrder');
  }
  
  allOrders.value = existingOrders;
});

const upcomingOrders = computed(() => allOrders.value.filter(o => o.status === 'upcoming'));
const previousOrders = computed(() => allOrders.value.filter(o => o.status === 'completed'));

const viewInvoice = (order) => alert('Viewing Invoice: ' + order.customerName);
const printInvoice = (order) => window.print();
</script>

<style scoped>
.custom-bg {
  background-image: url('~assets/back1.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  min-height: 100vh;
}

/* Consistent Soft White Container */
.pos-container {
  width: 100%;
  max-width: 900px;
  background: rgba(255, 255, 255, 0.92);
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.order-card {
  background: rgba(255, 255, 255, 0.5);
  border-radius: 8px;
}
</style>