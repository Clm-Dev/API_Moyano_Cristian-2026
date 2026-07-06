// === CONFIGURACIÓN DE VARIABLES DE ENTORNO ===
import dotenv from "dotenv";
dotenv.config();

// === LIBRERÍAS EXTERNAS ===
import express from "express";
import cors from "cors";

// === MIDDLEWARES LOCALES ===
import { auth } from "./src/middlewares/auth.middleware.js";

// === ENRUTADORES (ROUTERS) ===
import productsRouter from "./src/routes/products.router.js";
import categoriesRouter from "./src/routes/categories.router.js";
import usersRouter from "./src/routes/users.router.js";
import authRouter from "./src/routes/auth.router.js";

// === INICIALIZACIÓN DE LA APLICACIÓN ===
const app = express();

// === MIDDLEWARES GLOBALES ===
app.use(express.json());
app.use(cors());

// === RUTAS BASE / CONTROL DE ESTADO ===
app.get("/", (req, res) => {
  res.json({
    message: "Servidor funcionando correctamente",
  });
});

app.get("/up", (req, res) => {
  res.json({
    status: "ok",
    message: "Servidor activo",
  });
});

// === RUTAS PRINCIPALES DE LA API ===
app.use("/api/products", auth, productsRouter);
app.use("/api/categories", categoriesRouter);
app.use("/api/users", usersRouter);
app.use("/api/auth", authRouter);

// === MANEJO DE RUTAS NO ENCONTRADAS ===
app.use((req, res) => {
  res.status(404).json({ 
    error: "Ruta no encontrada" 
  });
});

export default app;

