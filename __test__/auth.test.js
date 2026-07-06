// === IMPORTACIÓN DE LIBRERÍAS ===
import request from "supertest";
import app from "../app.js";

// === PRUEBAS DE AUTENTICACIÓN ===
describe("POST /api/auth/login", () => {
  
  test("Credenciales inválidas", async () => {
    const user = {
      email: "mal@email.com",
      password: "123456",
    };

    const response = await request(app)
      .post("/api/auth/login")
      .send(user);

    expect(response.status).toBe(401);
  });

});