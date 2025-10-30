<template>
  <div class="min-h-screen bg-pink-50 p-6">
    <Navigation />

    <!-- Agregamos mt-8 para bajar todo el bloque de formulario + lista -->
    <div class="max-w-6xl mx-auto flex gap-6 mt-8">
      <!-- Formulario -->
      <div class="flex-1">
        <TaskForm 
          :task="selectedTask"
          @save="saveTask"
          @cancel="cancelEdit"
        />
      </div>

      <!-- Lista de tareas -->
      <div class="flex-1">
        <TaskList 
          :tasks="tasksStore.tasks"
          @select-task="editTask"
          @delete-task="deleteTask"
        />
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref, onMounted } from 'vue';
import { useTasksStore } from '../stores/tasks.js';
import { useAuthStore } from '../stores/auth.js';
import Navigation from '../components/Navigation.vue';
import TaskList from '../components/TaskList.vue';
import TaskForm from '../components/TaskForm.vue';

const tasksStore = useTasksStore();
const authStore = useAuthStore();
const selectedTask = ref(null);

onMounted(async () => {
  if (!authStore.token) {
    alert('Debes iniciar sesión');
    return;
  }
  authStore.setAuthHeader();
  await tasksStore.fetchTasks();
});

async function saveTask(task) {
  try {
    if (task.id) {
      await tasksStore.updateTask(task);
    } else {
      await tasksStore.createTask(task);
    }
  } catch (err) {
    console.error('Error en saveTask:', err.response?.data || err);
  } finally {
    selectedTask.value = null; //Esto limpia el formulario
  }
}

function cancelEdit() {
  selectedTask.value = null; //Esto limpia el formulario al cancelar
}


function editTask(task) {
  selectedTask.value = { ...task };
}

async function deleteTask(id) {
  if (confirm('¿Deseas eliminar esta tarea?')) {
    try {
      await tasksStore.deleteTask(id);
    } catch (err) {
      console.error('Error al eliminar tarea:', err.response?.data || err);
    }
  }
}
</script>
