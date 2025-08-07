   const express = require("express");
    const User = require("../../models/User");
    const jwt = require("jsonwebtoken"); 
    const Otp = require("../../models/Otp");
    const bcrypt = require("bcrypt");
    const { check, validationResult } = require('express-validator');
   const veri = async (req, res) => {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ success: false, err: errors.array()[0].msg });
    }

    const { email, otp } = req.body;

    try {
      const otpRecord = await Otp.findOne({ email });
      if (!otpRecord) {
        return res
          .status(400)
          .json({ success: false, err: "OTP not found or expired" });
      }

      if (otpRecord.otp !== otp) {
        return res.status(401).json({ success: false, err: "Invalid OTP" });
      }

      // ✅ Set isVerified = true
      await User.updateOne({ email }, { $set: { isVerified: true } });

      // ✅ Delete used OTP
      await Otp.deleteOne({ email });

      res.status(200).json({ success: true, message: "Account verified" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, err: "Server error" });
    }
  }
  module.exports={veri};