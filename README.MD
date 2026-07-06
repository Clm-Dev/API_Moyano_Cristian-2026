# 🚀 API REST Backend - Proyecto Final Talento Tech 2026

Este proyecto consiste en una **API REST** desarrollada en **Node.js** y **Express**, integrada con **Firebase (Firestore)** como base de datos en tiempo real. Cuenta con un sistema de seguridad basado en **JSON Web Tokens (JWT)** para la protección de rutas críticas y una suite completa de pruebas automatizadas utilizando **Jest** y **Supertest**.

---

## 🛠️ Tecnologías Utilizadas

- **Entorno de ejecución:** [Node.js](https://nodejs.org) (ES Modules)
- **Framework Web:** [Express](https://expressjs.com)
- **Base de Datos:** [Firebase Firestore](https://google.com)
- **Autenticación:** [jsonwebtoken (JWT)](https://npmjs.com)
- **Seguridad CORS:** [cors](https://npmjs.com)
- **Pruebas Automatizadas:** [Jest](https://jestjs.io) & [Supertest](https://npmjs.com)

---

## ⚙️ Configuración del Entorno

Para ejecutar este proyecto de forma local, crea un archivo `.env` en la raíz del directorio basado en las siguientes variables obligatorias:

```env
# Servidor
PORT=3000

# Seguridad
JWT_SECRET=tu_clave_secreta_jwt

# Credenciales de Firebase SDK
API_KEY=tu_firebase_api_key
AUTH_DOMAIN=tu_firebase_auth_domain
PROJECT_ID=tu_firebase_project_id
STORAGE_BUCKET=tu_firebase_storage_bucket
MESSAGING_SENDER_ID=tu_firebase_messaging_sender_id
APP_ID=tu_firebase_app_id
```

---

## 🚀 Instalación y Ejecución Local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com
   cd API_Moyano_Cristian-2026
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor en modo desarrollo:**
   ```bash
   npm start 
   ```
   npm run dev
   ```
   *El servidor correrá en: `http://localhost:3000`*

4. **Ejecutar la suite de pruebas (Tests):**
   ```bash
   npm test
   ```

---

## 🛣️ Documentación de Endpoints

### 🟢 Verificación de Estado (Públicos)

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| **GET** | `/` | Comprueba el funcionamiento inicial del servidor. |
| **GET** | `/up` | Retorna el estado activo del servicio. |

### 🔐 Autenticación (`/api/auth`)

| Método | Endpoint | Protección | Requisitos (Body JSON) |
| :--- | :--- | :--- | :--- |
| **POST** | `/login` | Pública | `email`, `password` (Retorna el JWT) |

### 📦 Productos (`/api/products`)
*Nota: Todas las rutas de productos requieren adjuntar la cabecera `Authorization: Bearer <token_jwt>`.*

| Método | Endpoint | Protección | Descripción |
| :--- | :--- | :--- | :--- |
| **GET** | `/` | 🔑 **JWT** | Obtiene el listado completo de productos. |
| **GET** | `/:id` | 🔑 **JWT** | Obtiene el detalle de un producto específico por ID. |
| **POST** | `/` | 🔑 **JWT** | Crea un nuevo producto (`name`, `price`, `stock`). |
| **PUT** | `/:id` | 🔑 **JWT** | Modifica los datos de un producto existente. |
| **DELETE** | `/:id` | 🔑 **JWT** | Elimina permanentemente un producto por ID. |

### 🗂️ Categorías (`/api/categories`)

| Método | Endpoint | Protección | Descripción |
| :--- | :--- | :--- | :--- |
| **GET** | `/` | Pública | Obtiene el listado de categorías de la tienda. |
| **GET** | `/:id` | Pública | Obtiene una categoría por ID. |
| **POST** | `/` | Pública | Registra una nueva categoría (`title`). |
| **PUT** | `/:id` | Pública | Actualiza el título de una categoría existente. |
| **DELETE** | `/:id` | Pública | Remueve una categoría por su ID. |

### 👥 Usuarios (`/api/users`)

| Método | Endpoint | Protección | Descripción |
| :--- | :--- | :--- | :--- |
| **GET** | `/users` | Pública | Lista los usuarios registrados en el sistema. |

---

## 🧪 Pruebas Unitarias y de Integración

La API incluye pruebas automáticas estructuradas que garantizan la integridad de las respuestas HTTP y el flujo correcto de los middlewares:

- **`app.test.js`**: Valida las respuestas base de conexión del servidor.
- **`auth.test.js`**: Verifica el correcto rechazo de credenciales inválidas (`401 Unauthorized`).
- **`products.test.js`**: Simula el ciclo CRUD completo inyectando dinámicamente tokens JWT válidos en las cabeceras HTTP.

---
## ✒ ... Autor
- **Cristian Moyano** - *Desarrollo Backend Completo* - [Clm-Dev](https://github.com/Clm-Dev)
