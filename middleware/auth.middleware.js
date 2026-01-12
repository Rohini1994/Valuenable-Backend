const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    // 🍪 Read token from cookie
    const token = req.cookies.token;
    console.log("token",token);

    if (!token) {
      return res.status(401).json({ message: "Unauthorized - token missing" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    next();
  } catch (err) {
    console.error("JWT ERROR:", err.message);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
