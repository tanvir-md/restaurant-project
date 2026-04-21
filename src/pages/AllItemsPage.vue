<template>
  <q-page class="q-pa-lg custom-bg">
    <div class="content-wrapper shadow-10">
      
      <div class="row items-center q-mb-lg">
        <div class="text-h4 text-weight-bold text-black">Menu Inventory</div>
        <q-space />
        <q-btn 
          color="black" 
          icon="add" 
          label="Add New Item" 
          @click="openDialog()" 
          unelevated 
        />
      </div>

      <q-table
        :rows="items"
        :columns="columns"
        row-key="name"
        :filter="filter"
        flat
        class="bg-transparent" 
      >
        <template v-slot:top-right>
          <q-input outlined dense debounce="300" v-model="filter" placeholder="Search..." bg-color="white">
            <template v-slot:append>
              <q-icon name="search" />
            </template>
          </q-input>
        </template>

        <template v-slot:body-cell-actions="props">
          <q-td :props="props">
            <q-btn flat round color="primary" icon="edit" size="sm" @click="editItem(props.row)" />
            <q-btn flat round color="negative" icon="delete" size="sm" @click="deleteItem(props.row)" />
          </q-td>
        </template>
      </q-table>
    </div>

    <q-dialog v-model="showDialog" persistent>
      <q-card style="width: 450px; border-radius: 12px;">
        <q-card-section class="bg-grey-9 text-white">
          <div class="text-h6">{{ isEdit ? 'Edit Item' : 'Add New Item' }}</div>
        </q-card-section>
        <q-card-section class="q-pt-md">
          <q-input v-model="formData.name" label="Item Name" outlined class="q-mb-md" />
          <q-input v-model="formData.category" label="Category" outlined class="q-mb-md" />
          <q-input v-model="formData.price" label="Price (৳)" type="number" outlined />
        </q-card-section>
        <q-card-actions align="right" class="q-pa-md">
          <q-btn label="Cancel" flat color="grey-8" v-close-popup />
          <q-btn color="black" :label="isEdit ? 'Update' : 'Save'" @click="saveItem" unelevated />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { Notify } from 'quasar';

const filter = ref('');
const items = ref([]);
const showDialog = ref(false);
const isEdit = ref(false);
const editIndex = ref(-1);
const formData = ref({ name: '', category: '', price: '' });

const columns = [
  { name: 'name', label: 'Item Name', field: 'name', align: 'left', sortable: true },
  { name: 'category', label: 'Category', field: 'category', align: 'left', sortable: true },
  { name: 'price', label: 'Price (৳)', field: 'price', align: 'right', sortable: true },
  { name: 'actions', label: 'Actions', field: 'actions', align: 'center' }
];

onMounted(() => {
  const saved = localStorage.getItem('restaurantItems');
  if (saved) items.value = JSON.parse(saved);
});

const openDialog = () => {
  formData.value = { name: '', category: '', price: '' };
  isEdit.value = false;
  showDialog.value = true;
};

const saveItem = () => {
  if (!formData.value.name || !formData.value.price) {
    Notify.create({ message: 'Name and Price are mandatory!', color: 'negative' });
    return;
  }
  if (isEdit.value) {
    items.value[editIndex.value] = { ...formData.value };
  } else {
    items.value.push({ ...formData.value });
  }
  localStorage.setItem('restaurantItems', JSON.stringify(items.value));
  showDialog.value = false;
  Notify.create({ message: 'Saved successfully!', color: 'positive' });
};

const editItem = (row) => {
  editIndex.value = items.value.indexOf(row);
  formData.value = { ...row };
  isEdit.value = true;
  showDialog.value = true;
};

const deleteItem = (row) => {
  const index = items.value.indexOf(row);
  items.value.splice(index, 1);
  localStorage.setItem('restaurantItems', JSON.stringify(items.value));
  Notify.create({ message: 'Deleted!', color: 'negative' });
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

/* কন্টেন্ট এরিয়া: এখানে Glassmorphism নেই, শুধু একটি হালকা সাদা কালার */
.content-wrapper {
  background-color: rgba(255, 255, 255, 0.85); /* ৮৫% সাদা, হালকা দেখা যাবে ইমেজ */
  border-radius: 16px;
  padding: 30px;
}
</style>