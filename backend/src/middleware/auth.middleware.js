const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret";
const COOKIE_NAME = "auth_token";

module.exports = (req, res, next) => {
  let token = null;
  // prefer cookie
  if (req.cookies && req.cookies[COOKIE_NAME]) token = req.cookies[COOKIE_NAME];
  // fallback to auth header
  if (!token && req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1];
  }
  if (!token) return next();
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.userId = payload.id;
  } catch (err) {
    // invalid token => ignore, not authenticated
  }
  return next();
};