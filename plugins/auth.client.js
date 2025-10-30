import { useAuthStore } from '~/stores/auth.js';

export default defineNuxtPlugin((nuxtApp) => {
  const authStore = useAuthStore(nuxtApp.$pinia);
  authStore.init(); // lee token desde localStorage y configura axios si quieres
});
