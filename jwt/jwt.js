const jwt = require("jsonwebtoken")
const dotenv = require("dotenv");
dotenv.config();
function generateToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email }, // payload
    process.env.JWT_SECRET,             // secret key
    { expiresIn: process.env.JWT_EXPIRES_IN } // expiry
  );
}
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

  if (!token) return res.status(401).json({ message: 'Access denied' });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user;
    next();
  });
}
module.exports = { generateToken, authenticateToken };