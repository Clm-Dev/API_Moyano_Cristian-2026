// === IMPORTACIÓN DE LIBRERÍAS ===
import { Router } from "express";

// === IMPORTACIÓN DE CONTROLADORES ===
import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory
} from "../controllers/categories.controller.js";

// === INICIALIZACIÓN DEL ENRUTADOR ===
const router = Router();

// === DEFINICIÓN DE RUTAS ===
router.post("/", createCategory);
router.get("/", getCategories);
router.get("/:id", getCategoryById);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);

export default router;