const jwt = require("jsonwebtoken");

const validateToken = (req, res, next) => {
  const token = req.cookies?.auth_token;
  if (!token) {
    return res.status(401).json({
      message: "Access denied. No token provided.",
      type: "error",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
    req.user = decoded;
    console.log("Token validated successfully for user:", decoded);
    return next();
  } catch (error) {
    const isExpired = error.name === "TokenExpiredError";
    return res.status(401).json({
      message: isExpired ? "Token expired." : "Invalid token.",
      type: "error",
    });
  }
};

module.exports = validateToken;