const jwt = require("jsonwebtoken");
const { promisify } = require("util");
require("dotenv").config();

const verifyAsync = promisify(jwt.verify);

const isAdmin = async (req, res, next) => {
  const token = req.headers.accesstoken;

  if (!token) {
    return res.status(401).json({ success: false, message: "Access token required" });
  }

  try {
    const decoded = await verifyAsync(token, process.env.JWT_ACCESS_SECRET); // replace with your secret

    if (decoded.type !== "admin") {
      return res.status(403).json({ success: false, message: "Admin access only" });
    }

    // Optionally attach decoded info to request
    req.headers.user = decoded;

    next(); // Proceed to next middleware or route
  } catch (err) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

module.exports = isAdmin;
