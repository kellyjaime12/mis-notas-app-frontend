<template>
  <div class="min-h-screen flex items-center justify-center bg-pink-50 p-6">
    <div class="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
      <h1 class="text-3xl font-bold text-pink-500 mb-6 text-center animate-pulse">
        Crear cuenta
      </h1>
      <form @submit.prevent="handleRegister" class="space-y-4">
        <input
          v-model="name"
          type="text"
          placeholder="Nombre completo"
          class="border p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
          required
        />
        <input
          v-model="email"
          type="email"
          placeholder="Correo"
          class="border p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
          required
        />
        <input
          v-model="password"
          type="password"
          placeholder="Contraseña"
          class="border p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
          required
        />
        <button
          type="submit"
          class="bg-pink-500 text-white px-6 py-3 w-full rounded-full shadow-lg hover:bg-pink-600 hover:scale-105 transition-transform duration-200"
        >
          Registrarse
        </button>
      </form>
      <p class="mt-4 text-center text-pink-700 text-sm">
        ¿Ya tienes cuenta? 
        <NuxtLink to="/login" class="font-semibold hover:underline">Inicia sesión</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const router = useRouter();
const name = ref('');
const email = ref('');
const password = ref('');

async function handleRegister() {
  try {
    await axios.post('http://localhost:3001/auth/register', {
      name: name.value,
      email: email.value,
      password: password.value,
    });
    alert('Cuenta creada con éxito 🎉, ya puedes iniciar sesión');
    router.push('/login');
  } catch (err) {
    console.error(err);
    alert('Error al registrar, verifica tus datos');
  }
}
</script>
