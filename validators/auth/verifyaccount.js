const {body}=require("express-validator");
const verify=[
    body("email", "Please provide a valid email").isEmail(),
    body("otp", "OTP is required").notEmpty(),
    body("otp", "OTP must be a number").isInt(),
  ]
  module.exports={verify};