// /middlewares/verifyAccessToken.js
const jwt = require("jsonwebtoken");
const { promisify } = require("util");
require("dotenv").config();

const verifyAsync = promisify(jwt.verify);

const verifyAccessToken = async (req, res, next) => {
  const token = req.headers["accesstoken"];

  if (!token) {
    return res.status(401).json({
      success: false,
      err: "Access token missing",
    });
  }

  try {
    const decoded = await verifyAsync(token, process.env.JWT_ACCESS_SECRET);

    // Attach decoded info
    req.headers.user = {
      userId: decoded.userId,
      email: decoded.email,
      isVerified: decoded.isVerified,
      type: decoded.type || "user",
    };

    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        err: "Access token has expired",
      });
    }

    return res.status(401).json({
      success: false,
      err: "Invalid access token",
    });
  }
};

module.exports = verifyAccessToken;
