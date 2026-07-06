// === CONFIGURACIÓN DE VARIABLES DE ENTORNO ===
import dotenv from "dotenv";
dotenv.config();

// === LIBRERÍAS EXTERNAS ===
import jwt from "jsonwebtoken";

// === MIDDLEWARE DE AUTENTICACIÓN ===
export const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 1. Validar la existencia de la cabecera Authorization
  if (!authHeader) {
    return res.status(401).json({ 
      message: "Token no enviado" 
    });
  }

  const token = authHeader.split(" ")[1];

  // 2. Validar que el token exista después del split
  if (!token) {
    return res.status(401).json({ 
      message: "Formato de token invalido" 
    });
  }

  // 3. Verificación y decodificación del JWT
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    req.user = decoded;
    next();
    
  } catch (error) {
    return res.status(403).json({ 
      message: "Token invalido o expirado" 
    });
  }
};