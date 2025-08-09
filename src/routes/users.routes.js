const express = require("express");
const {
  usersCollection,
  premiumsCollection,
  requestMealCollection,
  paymentCollection,
} = require("../utils/collections");
const verifyToken = require("../middleware/verifyToken");
const { ObjectId } = require("mongodb");

const router = express.Router();

// Save user
router.post("/", async (req, res) => {
  const user = req.body;
  const existUsers = await usersCollection.findOne({ email: user.email });
  if (existUsers) return res.send("User already exist");
  const result = await usersCollection.insertOne(user);
  res.send(result);
});

// Get role
router.get("/role/:email", async (req, res) => {
  const email = req.params.email;
  const user = await usersCollection.findOne({ email });
  if (user) res.send(user.role);
  else res.status(404).send("User not found");
});

// Get user by email
router.get("/:email", verifyToken, async (req, res) => {
  const email = req.params.email;
  const user = await usersCollection.findOne({ email });
  res.send(user);
});

// Check subscription
router.get("/check-subscription/:email", async (req, res) => {
  const email = req.params.email;
  const user = await usersCollection.findOne({ email });
  res.send(user);
});

// Update badge
router.patch("/update-based", verifyToken, async (req, res) => {
  const { email, packageType } = req.body;
  const result = await usersCollection.updateOne(
    { email },
    { $set: { badge: packageType } }
  );
  res.send(result);
});

module.exports = router;
