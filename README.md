# Mi Notas App 📝

Aplicación de gestión de tareas desarrollada con **Nuxt 3** en el frontend y **NestJS** en el backend.  
Permite **autenticación con JWT**, **CRUD completo de tareas**, y mantiene el estado global con **Pinia**.

---

## Tecnologías

**Frontend**
- [Nuxt 3](https://nuxt.com/) - Framework de Vue.js
- [Tailwind CSS](https://tailwindcss.com/) - Estilos modernos y responsivos
- [Pinia](https://pinia.vuejs.org/) - Manejo de estado global
- [Axios](https://axios-http.com/) - Consumo de APIs

**Backend**
- [NestJS](https://nestjs.com/) - Framework de Node.js
- [JWT](https://jwt.io/) - Autenticación y autorización
- [Bcrypt](https://www.npmjs.com/package/bcryptjs) - Hash de contraseñas
- Base de datos: SQLite / PostgreSQL (según configuración)

---

## Instalación

### Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/mi-notas-app.git
cd mi-notas-app


### Frontend 
cd frontend
npm install   # o pnpm install / yarn install
npm run dev   # Levanta el servidor en http://localhost:3000

### Backend
cd backend
npm install
npm run start:dev   # Levanta el backend en http://localhost:3001

## Uso

1. Abrir la aplicación en http://localhost:3000

2. Registrarse o iniciar sesión

3. Crear, editar, eliminar tareas

4. Visualizar el listado de tareas al lado del formulario

5. Logout limpia token y redirige al login

## Funcionalidades

Autenticación con JWT

CRUD completo de tareas

Estado global con Pinia

Diseño responsive con Tailwind

Validaciones básicas en frontend y backend

Bonus opcionales: Modo oscuro, exportación de tareas (pendiente)



##Decisiones técnicas

Se usa Pinia para manejar el estado global del usuario y tareas, evitando problemas de sincronización entre componentes.

Axios configurado con headers dinámicos según el token de usuario.

Componentes reutilizables (TaskForm, TaskList, Navigation) para mantener limpieza y escalabilidad.

Backend separado con NestJS, endpoints seguros con JWT.

Uso de localStorage para persistencia del token y usuario entre sesiones.

Separación de responsabilidades: Frontend solo renderiza y consume API; backend solo maneja lógica y base de datos.


## Estructura del proyecto
frontend/
├─ components/
│  ├─ TaskForm.vue
│  ├─ TaskList.vue
│  └─ Navigation.vue
├─ pages/
│  ├─ index.vue
│  ├─ login.vue
│  └─ dashboard.vue
├─ stores/
│  ├─ auth.js
│  └─ tasks.js
└─ README.md

backend/
├─ src/
│  ├─ auth/
│  ├─ users/
│  └─ tasks/
├─ main.ts
└─ README.md

##Autor

Kelly Ibarra

#########################################################################################################################
# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
