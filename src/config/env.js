require("dotenv").config();

const env = {
  port: Number(process.env.PORT || 3000),
  jwtSecret: process.env.JWT_SECRET || "dev_secret_change_me",
  dbFile: process.env.DB_FILE || "database.sqlite",
};

// En clase permitimos un secreto por defecto, pero avisamos para produccion.
if (env.jwtSecret === "dev_secret_change_me" && process.env.NODE_ENV === "production") {
  throw new Error("JWT_SECRET es obligatorio en produccion");
}

module.exports = env;
