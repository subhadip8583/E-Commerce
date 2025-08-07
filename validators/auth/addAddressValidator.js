const { body } = require("express-validator");

module.exports = [
  body("fullName").notEmpty().withMessage("Full name is required"),
  body("phoneNumber").notEmpty().withMessage("Phone number is required"),
  body("addressLine1").notEmpty().withMessage("Address line 1 is required"),
  body("city").notEmpty().withMessage("City is required"),
  body("state").notEmpty().withMessage("State is required"),
  body("postalCode").notEmpty().withMessage("Postal code is required"),
  body("country").notEmpty().withMessage("Country is required"),
];
