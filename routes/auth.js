const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Otp = require("../models/Otp");
const { body, validationResult } = require("express-validator");
const { promisify } = require("util");
const Item = require("../models/Item");
const verifyAccessToken = require("../middlewares/verifyAccessToken");
const isAdmin = require("../middlewares/isAdmin");
const Cart = require("../models/Cart");

const validator = require("../validators/auth/validator");
const controller = require("../controllers/auth/index");
const loginvali = require("../validators/auth/login");
const logincontroller = require("../controllers/auth/login");
const Generateotp = require("../controllers/auth/genotp");
const VerifyAccount= require("../validators/auth/verifyaccount");
const VerifyAccountController = require("../controllers/auth/verifyaccount");
const Refreshjwt = require("../controllers/auth/refreshjwt");
const CreateItem = require("../validators/auth/createitem");
const CreateItemController = require("../controllers/auth/createitem");
const getItemDetails = require("../controllers/auth/getitemdetails");
const UpdateItem = require("../validators/auth/upitem");
const UpdateItemController = require("../controllers/auth/upitem");
const Add = require("../controllers/auth/addtocart");
const Type = require("../controllers/auth/type");

// Signup Route
router.post(
  "/signup",
  validator.signUpValidator,
  controller.signUpController
);

// Login Route
router.post(
  "/login",
  loginvali.loginValidator,
 logincontroller.logincon
);

// Generate OTP Route
router.post(
  "/generateOtpForVerification",
   [body("email", "A valid email is required").isEmail()],
   Generateotp.genotp
);

// Verify OTP Route
router.post(
  "/verifyAccount",
   VerifyAccount.verify,
   VerifyAccountController.veri
);

router.post("/refreshJWT", 
 Refreshjwt.refresh
 );
 
 router.get("/getRole", verifyAccessToken,Type.typelog );

 
module.exports = router;
