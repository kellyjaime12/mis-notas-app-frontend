import { defineStore } from 'pinia'
import axios from 'axios'
import { useRouter } from 'vue-router'
import { useTasksStore } from './tasks.js'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: '',
    user: null,
  }),
  actions: {
    // Inicializa desde localStorage al cargar la app
    init() {
      const savedToken = localStorage.getItem('token')
      const savedUser = localStorage.getItem('user')

      if (savedToken) this.token = savedToken
      if (savedUser) this.user = JSON.parse(savedUser)

      this.setAuthHeader()
    },

    setAuthHeader() {
      if (this.token) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`
        console.log('[AuthStore] Header configurado:', this.token)
      } else {
        delete axios.defaults.headers.common['Authorization']
        console.log('[AuthStore] Header eliminado')
      }
    },

    async login({ email, password }) {
      const res = await axios.post('http://localhost:3001/auth/login', { email, password })
      this.token = res.data.access_token
      this.user = res.data.user

      localStorage.setItem('token', this.token)
      localStorage.setItem('user', JSON.stringify(this.user))

      this.setAuthHeader()
      console.log('[AuthStore] Login exitoso:', this.user)
    },

    handleLogout() {
      const router = useRouter()
      const tasksStore = useTasksStore()

      // Limpiar auth
      this.token = ''
      this.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')

      // Limpiar tareas
      tasksStore.tasks = []

      // Limpiar header de axios
      delete axios.defaults.headers.common['Authorization']

      // Redirigir al login
      router.push('/login')
    },
  },
})
