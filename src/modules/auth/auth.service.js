const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const env = require("../../config/env");
const users = require("./user.repository");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateRegisterInput({ name, email, password }) {
  if (!name || !email || !password) {
    return "name, email y password son obligatorios";
  }

  if (!EMAIL_REGEX.test(email)) {
    return "El email no tiene un formato valido";
  }

  if (password.length < 6) {
    return "El password debe tener minimo 6 caracteres";
  }

  return null;
}

function signToken(user) {
  // El token guarda solo datos minimos para identificar al usuario.
  return jwt.sign({ userId: user.id, email: user.email }, env.jwtSecret, {
    expiresIn: "2h",
  });
}

async function register(data) {
  const validationError = validateRegisterInput(data);
  if (validationError) {
    return { status: 400, body: { message: validationError } };
  }

  const email = data.email.trim().toLowerCase();
  const existingUser = users.findUserByEmail(email);
  if (existingUser) {
    return { status: 409, body: { message: "El email ya esta registrado" } };
  }

  // bcrypt convierte el password en un hash seguro antes de guardarlo.
  const passwordHash = await bcrypt.hash(data.password, 10);
  const user = users.createUser({
    name: data.name.trim(),
    email,
    passwordHash,
  });

  const publicUser = users.toPublicUser(user);
  return {
    status: 201,
    body: {
      user: publicUser,
      token: signToken(publicUser),
    },
  };
}

async function login({ email, password }) {
  if (!email || !password) {
    return { status: 400, body: { message: "email y password son obligatorios" } };
  }

  const user = users.findUserByEmail(email.trim().toLowerCase());
  if (!user) {
    return { status: 401, body: { message: "Credenciales invalidas" } };
  }

  const passwordIsValid = await bcrypt.compare(password, user.password_hash);
  if (!passwordIsValid) {
    return { status: 401, body: { message: "Credenciales invalidas" } };
  }

  const publicUser = users.toPublicUser(user);
  return {
    status: 200,
    body: {
      user: publicUser,
      token: signToken(publicUser),
    },
  };
}

function profile(userId) {
  const user = users.findUserById(userId);
  if (!user) {
    return { status: 404, body: { message: "Usuario no encontrado" } };
  }

  return { status: 200, body: { user: users.toPublicUser(user) } };
}

module.exports = {
  register,
  login,
  profile,
};
