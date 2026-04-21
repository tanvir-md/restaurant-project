<template>
  <q-page class="q-pa-md custom-bg">
    <div class="row q-col-gutter-md">
      <q-card v-for="item in store.items" :key="item.name" class="col-4">
        <q-card-section>
          <div class="text-h6">{{ item.name }}</div>
          <div>Price: ৳{{ item.price }}</div>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
import { usePosStore } from 'stores/posStore';

const store = usePosStore();
</script>

<style scoped>
/* ব্যাকগ্রাউন্ড ঠিক করার জন্য এই স্টাইলটি ব্যবহার করুন */
.custom-bg {
  /* Quasar এ ~assets ব্যবহার করা হয় src/assets ফোল্ডার বোঝাতে */
  background-image: url('~assets/back1.jpg') !important;
  background-size: cover !important;
  background-position: center !important;
  background-attachment: fixed !important;
  min-height: 100vh !important;
}
</style>