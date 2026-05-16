const app = require("./app");
const env = require("./config/env");
const migrate = require("./db/migrate");

migrate();

app.listen(env.port, () => {
  console.log(`Servidor escuchando en http://localhost:${env.port}`);
});
