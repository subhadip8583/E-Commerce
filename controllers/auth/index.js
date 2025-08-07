const { validationResult } = require("express-validator");

const User = require("../../models/User");

const signUpController = async (req, res) => {
  const { name, email, password, type } = req.body;

  // Validate input
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, err: errors.array() });
  }

  try {
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, err: "User already exists" });
    }

    // Create new user with optional 'type'
    let newUser;
    if (type) newUser = new User({name, email, password, type });
    else newUser = new User({name, email, password });
    await newUser.save();

    res
      .status(201)
      .json({ success: true, message: "User created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, err: "Server error" });
  }
};

module.exports = {
    signUpController
};
