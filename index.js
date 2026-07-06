// === CONFIGURACIÓN DE VARIABLES DE ENTORNO ===
import dotenv from "dotenv";
dotenv.config();

// === IMPORTACIÓN DEL SERVIDOR ===
import app from "./app.js";

// === AJUSTES DE PUERTO ===
const PORT = process.env.PORT || 3000;

// === INICIALIZACIÓN DEL SERVICIO ===
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo con éxito`);
  console.log(`🔗 Enlace local: http://localhost:${PORT}`);
});