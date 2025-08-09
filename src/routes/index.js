const router = require("express").Router();
const authRoutes = require("./auth.routes");
const userRoutes = require("./users.routes");
const adminRoutes = require("./admin.routes");
const mealsRoutes = require("./meals.routes");
const paymentRoutes = require("./payments.routes");
const reviewRoutes = require("./reviews.routes");

// Routes
router.use("/api/auth", authRoutes);
router.use("/api/users", userRoutes);
router.use("/api/admin", adminRoutes);
router.use("/api/meals", mealsRoutes);
router.use("/api/payments", paymentRoutes);
router.use("/api/reviews", reviewRoutes);

module.exports = router;
