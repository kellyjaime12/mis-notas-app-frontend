import { createApp } from 'vue';
import { createPinia } from 'pinia';
import router from './router';
import App from './App.vue';
import axios from 'axios';

const app = createApp(App);

const pinia = createPinia();
app.use(pinia);
app.use(router);

import { useAuthStore } from './stores/auth.js';
const authStore = useAuthStore(pinia);
authStore.init();

app.mount('#app');
