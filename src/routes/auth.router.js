// === IMPORTACIÓN DE LIBRERÍAS ===
import { Router } from "express";

// === IMPORTACIÓN DE CONTROLADORES ===
import { login } from "../controllers/auth.controller.js";

// === INICIALIZACIÓN DEL ENRUTADOR ===
const router = Router();

// === DEFINICIÓN DE RUTAS ===
router.post("/login", login);

export default router;