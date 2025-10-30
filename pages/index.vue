<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-pink-50 p-6 gap-6">
    <h1 class="text-4xl font-extrabold text-pink-500 animate-pulse">
      Bienvenido a <span class="text-pink-700">Mi Notas App</span>
    </h1>

    <!-- Botones de acción -->
    <div class="flex gap-4 flex-wrap justify-center">
      <NuxtLink 
        to="/login" 
        class="bg-pink-500 text-white px-6 py-3 rounded-full shadow-lg hover:bg-pink-600 hover:scale-105 transition-transform duration-200"
      >
        Ir a Login
      </NuxtLink>

      <NuxtLink
        to="/register"
        class="bg-pink-200 text-pink-700 px-6 py-3 rounded-full shadow-lg hover:bg-pink-300 hover:scale-105 transition-transform duration-200"
      >
        Crear Cuenta
      </NuxtLink>
    </div>

    <p class="mt-4 text-pink-700 text-sm text-center max-w-md">
      ¡Organiza tus tareas de forma divertida!
    </p>
  </div>
</template>

<style scoped>
/* Animación para el título */
h1 {
  transition: all 0.3s ease-in-out;
}
h1:hover {
  transform: scale(1.05);
}
</style>
