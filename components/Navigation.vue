<template>
  <nav class="bg-pink-50 p-4 flex justify-between items-center shadow-md rounded-b-2xl">
    <!-- Logo / Título -->
    <h1 class="font-bold text-xl text-pink-500">Mi Notas App</h1>

    <!-- Usuario y logout -->
    <div class="flex items-center space-x-4">
      <span class="text-pink-700 font-medium">
        Hola, {{ authStore.user?.name }} 👋
      </span>
      <button
        @click="handleLogout"
        class="bg-pink-500 text-white px-3 py-1 rounded-full hover:bg-pink-600 transition-colors shadow-sm"
      >
        Logout
      </button>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from '../stores/auth.js';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

// Limpiamos auth y redirigimos desde aquí
function handleLogout() {
  authStore.token = '';
  authStore.user = null;
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  delete axios.defaults.headers.common['Authorization'];
  
  router.push('/login');
}
</script>

<style scoped>
nav {
  transition: all 0.2s ease-in-out;
}
nav:hover {
  box-shadow: 0 6px 12px rgba(255, 182, 193, 0.3);
}
</style>
