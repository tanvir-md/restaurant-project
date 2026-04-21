<template>
  <q-page class="q-pa-md custom-bg">
    <div class="main-card shadow-15 q-pa-lg">
      
      <div class="text-h4 text-weight-bold text-grey-9 q-mb-md">Restaurant Management</div>
      
      <div class="row q-col-gutter-md">
        <div class="col-12 col-md-5">
          <div class="text-subtitle1 text-weight-bold q-mb-sm text-grey-8">
            {{ editIndex === -1 ? 'Add New Restaurant' : 'Edit Info' }}
          </div>
          
          <q-input v-model="form.name" label="Restaurant Name" outlined class="q-mb-sm" />
          <q-input v-model="form.address" label="Address" outlined class="q-mb-sm" />
          <q-input v-model="form.phone" label="Phone Number" outlined class="q-mb-sm" />
          <q-input v-model="form.branches" label="Branch Name(s)" outlined class="q-mb-sm" />
          
          <q-file v-model="logoFile" label="Upload Logo" outlined class="q-mb-md" accept="image/*" @update:model-value="handleLogoUpload" />
          
          <div v-if="form.logo" class="q-mb-md">
            <q-img :src="form.logo" style="width: 100px; height: 100px; border-radius: 8px;" />
          </div>

          <q-btn color="black" :label="editIndex === -1 ? 'Save Details' : 'Update Details'" @click="saveData" unelevated class="full-width q-mb-sm" />
          <q-btn v-if="editIndex !== -1" label="Cancel" flat color="grey" @click="resetForm" class="full-width" />
        </div>

        <div class="col-12 col-md-7">
          <div class="text-subtitle1 text-weight-bold q-mb-sm text-grey-8">Registered Restaurants</div>
          
          <div v-if="restaurants.length === 0" class="text-grey-6 text-center q-mt-lg">
            No restaurants added yet.
          </div>

          <q-list bordered separator class="rounded-borders bg-white">
            <q-item v-for="(item, index) in restaurants" :key="index">
              <q-item-section avatar>
                <q-avatar size="50px" rounded>
                  <img :src="item.logo || 'https://cdn.quasar.dev/img/avatar.png'" />
                </q-avatar>
              </q-item-section>
              
              <q-item-section>
                <q-item-label class="text-weight-bold text-grey-9">{{ item.name }}</q-item-label>
                <q-item-label caption>{{ item.address }} • {{ item.phone }}</q-item-label>
                <q-item-label caption>Branch: {{ item.branches }}</q-item-label>
              </q-item-section>

              <q-item-section side>
                <div class="row">
                  <q-btn icon="edit" flat round color="primary" @click="editItem(index)" />
                  <q-btn icon="delete" flat round color="negative" @click="deleteItem(index)" />
                </div>
              </q-item-section>
            </q-item>
          </q-list>
        </div>
      </div>

      <q-separator class="q-my-lg" />
      <div class="row q-gutter-sm justify-center">
        <q-btn outline color="black" label="All Items" @click="$router.push('/items')" />
        <q-btn outline color="black" label="Orders" @click="$router.push('/orders')" />
        <q-btn outline color="black" label="Invoice" @click="$router.push('/invoice')" />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { Notify } from 'quasar';

const restaurants = ref([]);
const editIndex = ref(-1); 
const logoFile = ref(null);

const form = ref({ name: '', address: '', phone: '', branches: '', logo: null });

onMounted(() => {
  const saved = localStorage.getItem('myRestaurants');
  if (saved) restaurants.value = JSON.parse(saved);
});

const handleLogoUpload = (file) => {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => { form.value.logo = e.target.result; };
  reader.readAsDataURL(file);
};

const saveData = () => {
  if (!form.value.name) {
      Notify.create({ message: 'Restaurant name is required!', color: 'negative' });
      return;
  }
  if (editIndex.value === -1) {
    restaurants.value.push({ ...form.value });
  } else {
    restaurants.value[editIndex.value] = { ...form.value };
    editIndex.value = -1;
  }
  localStorage.setItem('myRestaurants', JSON.stringify(restaurants.value));
  resetForm();
  Notify.create({ message: 'Saved successfully!', color: 'positive' });
};

const editItem = (index) => {
  editIndex.value = index;
  form.value = { ...restaurants.value[index] };
  logoFile.value = null;
};

const deleteItem = (index) => {
  restaurants.value.splice(index, 1);
  localStorage.setItem('myRestaurants', JSON.stringify(restaurants.value));
  Notify.create({ message: 'Deleted!', color: 'negative' });
};

const resetForm = () => {
  form.value = { name: '', address: '', phone: '', branches: '', logo: null };
  logoFile.value = null;
  editIndex.value = -1;
};
</script>

<style scoped>
/* ব্যাকগ্রাউন্ড ইমেজ */
.custom-bg {
  background-image: url('~assets/back1.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  min-height: 100vh;
}

/* কন্টেন্ট এরিয়া: সলিড হোয়াইট ডিজাইন */
.main-card {
  background-color: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  max-width: 900px;
  margin: 0 auto;
}
</style>