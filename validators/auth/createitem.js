const express = require("express");
const isAdmin = require("../../middlewares/isAdmin");
const { body, validationResult } = require("express-validator");
const create=[
    isAdmin,
    body("itemNumber").isString().notEmpty(),
    body("name").isString().notEmpty(),
    body("description").isString().notEmpty(),
    body("price").isFloat({ gt: 0 }),
    body("quantityAvailable").isInt({ min: 0 })
  ]
  module.exports={create};