const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const request = require("supertest");

process.env.NODE_ENV = "test";
process.env.JWT_SECRET = "test_secret";
process.env.DB_FILE = "tmp/test-auth.sqlite";

const dbPath = path.resolve(process.cwd(), process.env.DB_FILE);
fs.rmSync(dbPath, { force: true });

const migrate = require("../src/db/migrate");
const app = require("../src/app");

migrate();

test("registro exitoso", async () => {
  const response = await request(app).post("/api/auth/register").send({
    name: "Juan Perez",
    email: "juan@email.com",
    password: "123456",
  });

  assert.equal(response.status, 201);
  assert.equal(response.body.user.email, "juan@email.com");
  assert.ok(response.body.token);
  assert.equal(response.body.user.password_hash, undefined);
});

test("registro duplicado devuelve 409", async () => {
  const response = await request(app).post("/api/auth/register").send({
    name: "Juan Perez",
    email: "juan@email.com",
    password: "123456",
  });

  assert.equal(response.status, 409);
});

test("login exitoso", async () => {
  const response = await request(app).post("/api/auth/login").send({
    email: "juan@email.com",
    password: "123456",
  });

  assert.equal(response.status, 200);
  assert.equal(response.body.user.email, "juan@email.com");
  assert.ok(response.body.token);
});

test("login con password incorrecto devuelve 401", async () => {
  const response = await request(app).post("/api/auth/login").send({
    email: "juan@email.com",
    password: "incorrecto",
  });

  assert.equal(response.status, 401);
});

test("perfil sin token devuelve 401", async () => {
  const response = await request(app).get("/api/auth/profile");

  assert.equal(response.status, 401);
});

test("perfil con token valido devuelve 200", async () => {
  const loginResponse = await request(app).post("/api/auth/login").send({
    email: "juan@email.com",
    password: "123456",
  });

  const response = await request(app)
    .get("/api/auth/profile")
    .set("Authorization", `Bearer ${loginResponse.body.token}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.user.email, "juan@email.com");
});
