const express = require("express");
const User = require("../../models/User");
const jwt = require("jsonwebtoken");
const Otp = require("../../models/Otp");
const { validationResult } = require("express-validator");

// 🔁 MODIFIED: Import sendMail helper
const sendMail = require("../../utils/sendMail"); // 🆕 ADDED

const genotp = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res
      .status(400)
      .json({ success: false, err: errors.array()[0].msg });
  }

  const { email } = req.body;

  try {
    // ✅ Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, err: "User not found" });
    }

    // ✅ Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // ✅ Save or update OTP
    const existingOtp = await Otp.findOne({ email });
    if (existingOtp) {
      existingOtp.otp = otp;
      existingOtp.createdAt = new Date();
      await existingOtp.save();
    } else {
      await new Otp({ email, otp }).save();
    }

    // 🔁 MODIFIED: Send OTP via email
    await sendMail(email, "Your OTP for FlexiMart", `Your OTP is: ${otp}`); // 🆕 ADDED

    res.status(200).json({ success: true, message: "OTP sent to email" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, err: "Server error" });
  }
};

module.exports = { genotp };
