<template>
  <div class="bg-pink-50 p-4 rounded-2xl shadow-lg max-w-3xl mx-auto">
    <h2 class="text-xl font-bold mb-4 text-pink-500">Lista de Tareas 🌸</h2>
    
    <ul class="space-y-3">
      <li 
        v-for="task in tasks" 
        :key="task.id" 
        class="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm hover:shadow-md hover:bg-pink-100 transition-all cursor-pointer"
      >
        <!-- Info de la tarea -->
        <div @click="$emit('select-task', task)" class="flex flex-col space-y-1">
          <p class="font-semibold text-pink-600">{{ task.title }}</p>
          <p class="text-sm text-gray-600">{{ task.description }}</p>
          <p class="text-sm text-gray-500">Categoría: {{ task.category }}</p>
          <p class="text-sm text-gray-500">Estado: {{ task.completed ? '✅ Completada' : '⏳ Pendiente' }}</p>
        </div>

        <!-- Botón eliminar -->
        <button 
          @click="$emit('delete-task', task.id)" 
          class="bg-pink-500 text-white px-3 py-1 rounded-full hover:bg-pink-600 transition-colors shadow-sm"
        >
          Eliminar
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup>
const props = defineProps({
  tasks: {
    type: Array,
    required: true
  }
});
const emit = defineEmits(['select-task', 'delete-task']);
</script>

<style scoped>
li:hover {
  transform: translateY(-2px);
  transition: all 0.2s ease-in-out;
}
</style>
