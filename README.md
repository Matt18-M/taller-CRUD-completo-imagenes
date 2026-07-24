# API de Productos con JWT

Backend desarrollado con **Node.js**, **Express**, **TypeScript**, **Prisma ORM** y **PostgreSQL** para la gestión de productos con autenticación mediante **JWT**. La aplicación permite registrar usuarios, iniciar sesión, administrar productos con imágenes y consultar la documentación interactiva mediante Swagger.

---

## Tecnologías utilizadas

- Node.js
- Express
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT (jsonwebtoken)
- Bcrypt
- Multer
- Swagger (OpenAPI)

---

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/Matt18-M/taller-CRUD-completo-imagenes.git 
```

Ingresar al proyecto:

```bash
cd productos-node
```

Instalar dependencias:

```bash
npm install
```

---

## Variables de entorno

Crear un archivo **.env** con la siguiente configuración:

```env
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/productos_jwt?schema=public"
JWT_SECRET="tu_clave_secreta"
```

---

## Ejecutar el proyecto

```bash
npm run dev
```

Servidor:

```
http://localhost:3001
```

---

## Documentación Swagger

La documentación de la API está disponible en:

```
http://localhost:3001/api-docs
```

Desde Swagger es posible:

- Iniciar sesión.
- Copiar el token JWT.
- Autorizar mediante el botón **Authorize**.
- Probar todos los endpoints protegidos.

---

## Funcionalidades

### Autenticación

- Registro de usuarios
- Inicio de sesión
- Perfil del usuario autenticado
- Cierre de sesión

### Productos

- Obtener productos
- Registrar productos con imagen
- Actualizar productos
- Eliminar productos
- Obtener imagen de un producto

---

## Estructura del proyecto

```
src/
│
├── controllers/
├── database/
├── middlewares/
├── routers/
├── swagger.ts
└── index.ts

prisma/
.env
package.json
tsconfig.json
```

---

## Autor

Mateo Molina