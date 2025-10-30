<template>
  <div class="bg-pink-50 shadow-lg rounded-2xl p-6 mb-6 max-w-md mx-auto">
    <h2 class="text-2xl font-bold mb-4 text-pink-500">
      {{ task?.id ? 'Editar Tarea' : 'Nueva Tarea' }}
    </h2>

    <form @submit.prevent="onSubmit" class="space-y-4">
      <!-- Título -->
      <div>
        <label class="block text-gray-700 font-medium mb-1">Título</label>
        <input
          v-model="form.title"
          type="text"
          placeholder="Ej: Dormir"
          class="w-full border border-pink-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-pink-100"
          required
        />
      </div>

      <!-- Descripción -->
      <div>
        <label class="block text-gray-700 font-medium mb-1">Descripción</label>
        <textarea
          v-model="form.description"
          placeholder="Ej: Ir a mimir"
          class="w-full border border-pink-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-pink-100"
          rows="3"
          required
        ></textarea>
      </div>

      <!-- Categoría -->
      <div>
        <label class="block text-gray-700 font-medium mb-1">Categoría</label>
        <input
          v-model="form.category"
          type="text"
          placeholder="Ej: Noche"
          class="w-full border border-pink-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-pink-100"
        />
      </div>

      <!-- Completada -->
      <div class="flex items-center space-x-2">
        <input
          v-model="form.completed"
          type="checkbox"
          id="completed"
          class="h-5 w-5 text-pink-500 border-pink-200 rounded"
        />
        <label for="completed" class="text-gray-700 font-medium">Completada</label>
      </div>

      <!-- Botones -->
      <div class="flex justify-end space-x-3 mt-4">
        <button
          type="button"
          @click="$emit('cancel')"
          class="px-4 py-2 bg-pink-200 hover:bg-pink-300 text-pink-700 font-semibold rounded-full transition-all"
        >
          Cancelar
        </button>
        <button
          type="submit"
          class="px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-full transition-all shadow-md"
        >
          {{ task?.id ? 'Actualizar' : 'Crear' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  task: Object
})
const emit = defineEmits(['save', 'cancel'])

const form = reactive({
  title: '',
  description: '',
  category: '',
  completed: false,
})

watch(
  () => props.task,
  (newTask) => {
    if (newTask) {
      form.title = newTask.title || ''
      form.description = newTask.description || ''
      form.category = newTask.category || ''
      form.completed = newTask.completed || false
    } else {
      form.title = ''
      form.description = ''
      form.category = ''
      form.completed = false
    }
  },
  { immediate: true }
)

function onSubmit() {
  emit('save', { ...form, id: props.task?.id })
}
</script>
