const jwt = require("jsonwebtoken");

const validateToken = (req, res, next) => {
  const token = req.cookies?.auth_token;
  console.log(req.cookies)
  console.log("Validating token:", token ? "Token found" : "No token found");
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
    console.log("Decoded user:", req.user);
    if(req.user.role !== 'admin'){
      return res.status(403).json({
        message: "Access denied. Admins only.",
        type: "error",
      });
    }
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