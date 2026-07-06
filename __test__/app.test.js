// === IMPORTACIÓN DE LIBRERÍAS ===
import request from "supertest";
import app from "../app.js";

// === PRUEBAS DEL ENDPOINT BASE ===
describe("GET /", () => {
  test("espero que responda un status 200 y un mensaje", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Servidor funcionando correctamente");
  });
});

// === PRUEBAS DE AUTENTICACIÓN ===
describe("POST /api/auth/login", () => {
  test("espero que responda 401 si las credenciales son incorrectas", async () => {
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