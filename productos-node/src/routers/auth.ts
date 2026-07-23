import { Router } from "express";
import multer from "multer";

import { login, registrar, perfil, logout } from "../controllers/auth.controller.js";
import { obtenerProductos, obtenerProductoFoto, registrarProducto, actualizarProducto, eliminarProducto } from "../controllers/producto.controller.js";

import { validarAuth } from "../middlewares/auth.middleware.js";

const router = Router();

const upload = multer({
    storage: multer.memoryStorage()
});


router.post("/login", login);

router.post("/registrar", registrar);

router.get("/perfil", validarAuth, perfil);

router.post("/logout", validarAuth, logout);



router.get("/productos", validarAuth, obtenerProductos);

router.get("/productos/:id/foto", validarAuth, obtenerProductoFoto);

router.post(
    "/productos/registrar",
    validarAuth,
    upload.single("file"),
    registrarProducto
);

router.put(
    "/productos/:id",
    validarAuth,
    upload.single("file"),
    actualizarProducto
);

router.delete(
    "/productos/:id",
    validarAuth,
    eliminarProducto
);

export default router;