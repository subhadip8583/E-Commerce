const express = require("express");
const jwt = require("jsonwebtoken");
const { promisify } = require("util");

const refresh = async (req, res) => {
  const verifyTokenAsync = promisify(jwt.verify);
  const signTokenAsync = promisify(jwt.sign);

  // 🧠 Get refresh token from body (or optionally headers/cookies)
  const refreshToken =
    req.body?.refreshToken || req.headers["refreshtoken"]; // Optional fallback

  if (!refreshToken) {
    return res
      .status(400)
      .json({ success: false, err: "Refresh token is required" });
  }

  try {
    // ✅ Verify the refresh token
    const decoded = await verifyTokenAsync(
      refreshToken,
      process.env.JWT_REFRESH_SECRET
    );

    // ✅ Re-sign a new access token
    const newAccessToken = await signTokenAsync(
      {
        userId: decoded.userId,
        email: decoded.email,
        isVerified: decoded.isVerified,
        type: decoded.type,
      },
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: "15m" } // or your desired expiry time
    );

    return res.status(200).json({
      success: true,
      accessToken: newAccessToken,
    });
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res
        .status(403)
        .json({ success: false, err: "Refresh token expired" });
    } else if (err.name === "JsonWebTokenError") {
      return res
        .status(403)
        .json({ success: false, err: "Invalid refresh token" });
    } else {
      console.error("Unexpected error in refresh route:", err);
      return res.status(500).json({ success: false, err: "Server error" });
    }
  }
};

module.exports = { refresh };
