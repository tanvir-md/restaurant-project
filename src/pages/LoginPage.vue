<template>
  <q-page class="flex flex-center bg-container">
    <div class="minimalist-card q-pa-lg shadow-15" style="width: 400px; max-width: 90vw;">
      
      <div class="text-h5 text-weight-bold text-black q-mb-md text-center">
        {{ isRegistering ? 'Create Account' : 'Sign In' }}
      </div>
      
      <div class="text-caption text-grey-6 text-center q-mb-lg">
        {{ isRegistering ? 'Register to start your business' : 'Enter your email and password' }}
      </div>

      <q-input 
        v-model="form.email" 
        label="Email" 
        outlined 
        dense 
        class="q-mb-md" 
      />
      <q-input 
        v-model="form.password" 
        label="Password" 
        type="password" 
        outlined 
        dense 
        class="q-mb-md" 
      />
      
      <div v-if="isRegistering">
        <q-input v-model="form.name" label="Full Name" outlined dense class="q-mb-md" />
        <q-input v-model="form.confirmPassword" label="Confirm Password" type="password" outlined dense class="q-mb-md" />
        <q-input v-model="form.phone" label="Phone" outlined dense class="q-mb-md" />
      </div>

      <q-btn 
        :label="isRegistering ? 'Register Now' : 'Sign In'" 
        color="black" 
        class="full-width q-mt-sm" 
        size="md"
        unelevated
        @click="handleSubmit" 
      />

      <div class="text-center q-mt-md">
        <q-btn 
          flat 
          dense 
          color="primary" 
          @click="toggleMode" 
          :label="isRegistering ? 'Back to Login' : 'Create an account'" 
        />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { Notify } from 'quasar';

const router = useRouter();
const isRegistering = ref(false);
const form = reactive({ name: '', email: '', password: '', confirmPassword: '', phone: '' });

const toggleMode = () => { isRegistering.value = !isRegistering.value; };

const handleSubmit = () => {
  if (isRegistering.value) {
    if (form.password !== form.confirmPassword) {
      Notify.create({ message: 'Passwords do not match!', color: 'negative' });
      return;
    }
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    users.push({ name: form.name, email: form.email, password: form.password, phone: form.phone });
    localStorage.setItem('registeredUsers', JSON.stringify(users));
    Notify.create({ message: 'Registration Successful!', color: 'positive' });
    isRegistering.value = false;
  } else {
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const user = users.find(u => u.email === form.email && u.password === form.password);
    if (user) { router.push('/setup'); } 
    else { Notify.create({ message: 'Invalid credentials!', color: 'negative' }); }
  }
};
</script>

<style scoped>
.bg-container {
  background-image: url('~assets/back1.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  min-height: 100vh;
}

/* Minimalist Solid Style */
.minimalist-card {
  background-color: #ffffff;
  border-radius: 8px; /* Square-ish modern look */
  border: 1px solid #e0e0e0;
}
</style>