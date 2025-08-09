import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { verifyAdmin } from "../middleware/verifyAdmin.js";
import {
  getAllMeals,
  getMealById,
  createMeal,
  updateMeal,
  deleteMeal,
} from "../controllers/meals.controller.js";

const router = express.Router();

router.get("/", getAllMeals);
router.get("/:id", getMealById);
router.post("/", verifyToken, verifyAdmin, createMeal);
router.patch("/:id", verifyToken, verifyAdmin, updateMeal);
router.delete("/:id", verifyToken, verifyAdmin, deleteMeal);

export default router;
