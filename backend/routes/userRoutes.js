const express = require("express");
const router = express.Router();
const User = require("../models/User");
const upload = require("../config/upload");

// GET all users
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// CREATE user (with image upload)
router.post("/", upload.single("avatar"), async (req, res) => {
  const user = await User.create({
    name: req.body.name,
    role: req.body.role,
    email: req.body.email,
    avatar: req.file ? req.file.filename : null
  });
  res.json(user);
});

// UPDATE user
router.put("/:id", async (req, res) => {
  const updated = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE user
router.delete("/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

module.exports = router;
