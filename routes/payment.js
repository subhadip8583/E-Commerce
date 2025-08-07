const express = require("express");
const { body } = require("express-validator");
const controller = require("../controllers/auth/payment.controller.js");
const AuthMiddleware = require("../middlewares/verifyAccessToken.js");

const router = express.Router();

router.post(
  "/checkout",
  [
    body("cartId")
      .isString()
      .isLength({ min: 24, max: 24 })
      .withMessage("Invalid cartId"),
    AuthMiddleware,
  ],
  controller.checkout
);

router.get("/success", controller.success);

module.exports = router;
