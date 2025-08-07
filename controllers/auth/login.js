const express = require("express");
const User = require("../../models/User");
const jwt = require("jsonwebtoken");
const { validationResult } = require("express-validator");
const bcrypt = require("bcrypt");

const logincon = async (req, res) => {
  // Check validation result
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, err: errors.array() });
  }

  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(401)
        .json({ success: false, err: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, err: "Invalid email or password" });
    }

    // Check verification
    if (!user.isVerified) {
      return res
        .status(403)
        .json({ success: false, err: "Account not verified" });
    }

    // Generate JWTs
    const accessToken = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        password: user.password,
        isVerified: user.isVerified,
        type: user.type,
        
      },
      process.env.JWT_ACCESS_SECRET,
      {
        expiresIn: "15m",
      }
    );
    const refreshToken = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        password: user.password,
        isVerified: user.isVerified,
        type: user.type,
       
      },
      process.env.JWT_REFRESH_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      success: true,
      accessToken,
      refreshToken,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, err: "Server error" });
  }
};
module.exports = {
  logincon,
};
