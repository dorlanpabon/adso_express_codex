const authService = require("./auth.service");

async function register(req, res) {
  const result = await authService.register(req.body);
  return res.status(result.status).json(result.body);
}

async function login(req, res) {
  const result = await authService.login(req.body);
  return res.status(result.status).json(result.body);
}

function profile(req, res) {
  const result = authService.profile(req.user.userId);
  return res.status(result.status).json(result.body);
}

module.exports = {
  register,
  login,
  profile,
};
