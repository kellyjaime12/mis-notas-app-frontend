import { defineStore } from 'pinia'
import axios from 'axios'
import { useAuthStore } from './auth.js'

export const useTasksStore = defineStore('tasks', {
  state: () => ({
    tasks: [],
  }),
  actions: {
    async fetchTasks() {
      const authStore = useAuthStore()
      if (!authStore.token) throw new Error('Token no válido')

      const res = await axios.get('http://localhost:3001/tasks', {
        headers: { Authorization: `Bearer ${authStore.token}` },
      })

      this.tasks = res.data
      return this.tasks
    },

    async createTask(task) {
      const authStore = useAuthStore()
      if (!authStore.token) throw new Error('Token no válido')

      const res = await axios.post('http://localhost:3001/tasks', task, {
        headers: { Authorization: `Bearer ${authStore.token}` },
      })

      this.tasks.push(res.data)
      return res.data
    },

    async updateTask(task) {
      const authStore = useAuthStore()
      if (!authStore.token) throw new Error('Token no válido')

      const res = await axios.put(`http://localhost:3001/tasks/${task.id}`, task, {
        headers: { Authorization: `Bearer ${authStore.token}` },
      })

      const index = this.tasks.findIndex(t => t.id === task.id)
      if (index !== -1) this.tasks[index] = res.data
      return res.data
    },

    async deleteTask(id) {
      const authStore = useAuthStore()
      if (!authStore.token) throw new Error('Token no válido')

      await axios.delete(`http://localhost:3001/tasks/${id}`, {
        headers: { Authorization: `Bearer ${authStore.token}` },
      })

      this.tasks = this.tasks.filter(t => t.id !== id)
    },
  },
})
