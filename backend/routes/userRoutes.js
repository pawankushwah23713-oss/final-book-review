const express = require("express");
const User = require("../models/User");
const router = express.Router();

// Signup
router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  console.log("this is my body", req.body);
  try {
    const user = new User({ name, email, password });
    await user.save();
    res.json({message:"inserted"});
  } catch (err) {
    res.json({ error: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  console.log(req.body);
  const user = await User.findOne({ email, password });
  if (!user) return res.json({ message: "Invalid credentials" });
  res.json(user);
});

module.exports = router;