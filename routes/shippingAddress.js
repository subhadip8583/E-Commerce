const express = require("express");
const router = express.Router();
const addAddress = require("../controllers/auth/addAddressController");
const addAddressValidator = require("../validators/auth/addAddressValidator");
const { validationResult } = require("express-validator");
const verifyAccessToken = require("../middlewares/verifyAccessToken");
const updateAddress = require("../controllers/auth/updateAddressController");
const deleteAddress = require("../controllers/auth/deleteAddressController");
//add shipping address route
router.post(
  "/add",
  verifyAccessToken,
  addAddressValidator,
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  },
  addAddress
);
//update shipping address route
router.put("/update", verifyAccessToken, updateAddress);
//delete shipping address route
router.delete("/delete", verifyAccessToken, deleteAddress);

module.exports = router;
