// === CONFIGURACIÓN DE VARIABLES DE ENTORNO ===
import dotenv from "dotenv";
dotenv.config();

// === LIBRERÍAS EXTERNAS ===
import jwt from "jsonwebtoken";

// === GENERADOR DE TOKENS ===
export const generateToken = (userData) => {
  const payload = {
    id: userData.id,
  };

  return jwt.sign(payload, process.env.JWT_SECRET, { 
    expiresIn: "5h" 
  });
};
