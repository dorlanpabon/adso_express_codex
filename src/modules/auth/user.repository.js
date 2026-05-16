const db = require("../../db/connection");

function toPublicUser(user) {
  if (!user) return null;

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.created_at,
  };
}

function createUser({ name, email, passwordHash }) {
  const statement = db.prepare(`
    INSERT INTO users (name, email, password_hash)
    VALUES (@name, @email, @passwordHash)
  `);

  const result = statement.run({ name, email, passwordHash });
  return findUserById(result.lastInsertRowid);
}

function findUserByEmail(email) {
  return db.prepare("SELECT * FROM users WHERE email = ?").get(email);
}

function findUserById(id) {
  return db.prepare("SELECT * FROM users WHERE id = ?").get(id);
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  toPublicUser,
};
