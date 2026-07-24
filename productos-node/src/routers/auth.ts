import { Router } from "express";
import multer from "multer";

import { login, registrar, perfil, logout } from "../controllers/auth.controller.js";
import { obtenerProductos, obtenerProductoFoto, registrarProducto, actualizarProducto, eliminarProducto } from "../controllers/producto.controller.js";

import { validarAuth } from "../middlewares/auth.middleware.js";

const router = Router();

const upload = multer({
    storage: multer.memoryStorage()
});


/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Iniciar sesión
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: admin
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Inicio de sesión exitoso.
 *       401:
 *         description: Usuario o contraseña incorrectos.
 */
router.post("/login", login);

/**
 * @swagger
 * /auth/registrar:
 *   post:
 *     summary: Registrar un nuevo usuario
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *               - rol
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *               rol:
 *                 type: string
 *     responses:
 *       201:
 *         description: Usuario registrado correctamente.
 *       400:
 *         description: El usuario ya existe.
 */
router.post("/registrar", registrar);

/**
 * @swagger
 * /auth/perfil:
 *   get:
 *     summary: Obtener el perfil del usuario autenticado
 *     tags: [Autenticación]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Perfil obtenido correctamente.
 *       401:
 *         description: No autorizado.
 *       403:
 *         description: Token inválido.
 */
router.get("/perfil", validarAuth, perfil);

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Cerrar sesión
 *     tags: [Autenticación]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sesión cerrada correctamente.
 */
router.post("/logout", validarAuth, logout);


/**
 * @swagger
 * /auth/productos:
 *   get:
 *     summary: Obtener todos los productos
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de productos obtenida correctamente.
 *       401:
 *         description: Token no proporcionado.
 *       403:
 *         description: Token inválido.
 */
router.get("/productos", validarAuth, obtenerProductos);

/**
 * @swagger
 * /auth/productos/{id}/foto:
 *   get:
 *     summary: Obtener la imagen de un producto
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del producto
 *     responses:
 *       200:
 *         description: Imagen obtenida correctamente.
 *       404:
 *         description: Imagen no encontrada.
 */
router.get("/productos/:id/foto", validarAuth, obtenerProductoFoto);


/**
 * @swagger
 * /auth/productos/registrar:
 *   post:
 *     summary: Registrar un nuevo producto
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - categoria
 *               - file
 *             properties:
 *               nombre:
 *                 type: string
 *               categoria:
 *                 type: string
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Producto registrado correctamente.
 *       400:
 *         description: Datos inválidos.
 *       401:
 *         description: No autorizado.
 */
router.post(
    "/productos/registrar",
    validarAuth,
    upload.single("file"),
    registrarProducto
);

/**
 * @swagger
 * /auth/productos/{id}:
 *   put:
 *     summary: Actualizar un producto
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del producto
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               categoria:
 *                 type: string
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Producto actualizado correctamente.
 *       404:
 *         description: Producto no encontrado.
 */
router.put(
    "/productos/:id",
    validarAuth,
    upload.single("file"),
    actualizarProducto
);


/**
 * @swagger
 * /auth/productos/{id}:
 *   delete:
 *     summary: Eliminar un producto
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del producto
 *     responses:
 *       200:
 *         description: Producto eliminado correctamente.
 *       404:
 *         description: Producto no encontrado.
 */
router.delete(
    "/productos/:id",
    validarAuth,
    eliminarProducto
);

export default router;