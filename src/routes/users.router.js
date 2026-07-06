// === IMPORTACIÓN DE LIBRERÍAS ===
import { Router } from "express";

// === INICIALIZACIÓN DEL ENRUTADOR ===
const router = Router();

// === DEFINICIÓN DE RUTAS ===
router.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "Ana" },
    { id: 2, name: "Pedro" }
  ]);
});

export default router;