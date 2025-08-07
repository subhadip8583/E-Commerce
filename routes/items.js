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
const VerifyAccount = require("../validators/auth/verifyaccount");
const VerifyAccountController = require("../controllers/auth/verifyaccount");
const Refreshjwt = require("../controllers/auth/refreshjwt");
const CreateItem = require("../validators/auth/createitem");
const CreateItemController = require("../controllers/auth/createitem");
const getItemDetails = require("../controllers/auth/getitemdetails");
const UpdateItem = require("../validators/auth/upitem");
const UpdateItemController = require("../controllers/auth/upitem");
const Add = require("../controllers/auth/addtocart");
const { modifyCart } = require("../controllers/auth/modifycart");
const { deleteCartItem } = require("../controllers/auth/deleteCartItem");
const getcartitem = require("../controllers/auth/getallcartitem");

const upload = require("../middlewares/multer"); // your multer file

const Cartitem = require("../controllers/auth/mycart");
const deleteItemController = require("../controllers/auth/deleteItemController");

// Use upload middleware before validation/controller
router.post(
  "/createItem",
  upload.array("images", 100), // allow up to 100 images
  CreateItem.create,
  CreateItemController.create
);

// GET /getItemDetails → Fetch all items
router.get("/getItemDetails", getItemDetails.getIDetails);

// GET specific item by ID
router.get("/getItemDetails/:id", getItemDetails.getItemById);

//dellet item
router.delete(
  "/deleteItem/:id",
  verifyAccessToken,
  isAdmin,
  deleteItemController
);

router.put(
  "/updateItem/:id",
  UpdateItem.update,
  upload.array("images", 100),
  UpdateItemController.up
);

//add to cart routs
router.post("/add", verifyAccessToken, Add.add);

// get all cart items
router.get("/cart", verifyAccessToken, getcartitem.getcitem);
// PUT /item/modify-cart
router.put("/modify-cart", verifyAccessToken, modifyCart);

// dellet cart

router.delete("/cart/item/:itemId", verifyAccessToken, deleteCartItem);

router.get("/my-cart", verifyAccessToken, Cartitem.cartitem);

module.exports = router;
