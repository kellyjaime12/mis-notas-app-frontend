<template>
  <div class="min-h-screen flex items-center justify-center bg-pink-50">
    <div class="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
      <h1 class="text-3xl font-extrabold mb-4 text-pink-500 text-center">Bienvenido</h1>
      <p class="text-center text-pink-400 mb-6">Inicia sesión para ver tus notas</p>

      <form @submit.prevent="handleLogin" class="flex flex-col gap-4">
        <input
          v-model="email"
          type="email"
          placeholder="Correo"
          class="border border-pink-200 p-3 rounded-xl focus:ring-2 focus:ring-pink-300 focus:outline-none"
          required
        />
        <input
          v-model="password"
          type="password"
          placeholder="Contraseña"
          class="border border-pink-200 p-3 rounded-xl focus:ring-2 focus:ring-pink-300 focus:outline-none"
          required
        />
        <button
          type="submit"
          class="bg-pink-400 text-white font-semibold px-4 py-3 rounded-xl hover:bg-pink-500 transition-colors shadow-md"
        >
          Iniciar sesión
        </button>
      </form>

      <p class="text-center text-pink-300 mt-4 text-sm">¡Que tengas un buen día! </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth.js';
import { useRouter } from 'vue-router';

const email = ref('');
const password = ref('');
const authStore = useAuthStore();
const router = useRouter();

async function handleLogin() {
  try {
    await authStore.login({ email: email.value, password: password.value });
    router.push('/dashboard');
  } catch (err) {
    alert('Credenciales incorrectas');
  }
}
</script>
