// === IMPORTACIÓN DE UTILIDADES ===
import { generateToken } from "../utils/token.generator.js";

// === DATOS DE USUARIO POR DEFECTO ===
const default_user = {
    id: 1,
    email: "user@email.com",
    password: "strongPass123",
    admin: true,
};

// === CONTROLADOR DE AUTENTICACIÓN ===
export const login = (req, res) => {
    const { email, password } = req.body;

    // 1. Validar que los campos no estén vacíos
    if (!email || !password) {
        return res.status(400).json({
            message: "Faltan credenciales",
        });
    }

    // 2. Validar que las credenciales coincidan
    if (email !== default_user.email || password !== default_user.password) {
        return res.status(401).json({
            message: "Credenciales inválidas",
        });
    }

    // 3. Generar token y responder
    const token = generateToken(default_user);

    res.json({
        message: "Login exitoso",
        token,
    });
};