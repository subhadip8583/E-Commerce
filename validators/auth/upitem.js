const express = require("express");
const isAdmin = require("../../middlewares/isAdmin");
const { body, validationResult } = require("express-validator");
const update = [
  isAdmin,
  // Optional validation
  body("name").optional().isString().notEmpty(),
  body("description").optional().isString().notEmpty(),
  body("price").optional().isFloat({ gt: 0 }),
  body("quantityAvailable").optional().isInt({ min: 0 }),
];
module.exports = { update };
