const { body } = require("express-validator");

const signUpValidator = [
  body("email", "Enter a valid email").isEmail(),
  body("password", "Password must be at least 6 characters").isLength({
    min: 6,
  }),
  body("type").optional().isIn(["user", "admin"]),
];

module.exports = {
    signUpValidator
};