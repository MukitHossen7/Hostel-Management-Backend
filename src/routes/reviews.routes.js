import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import {
  getAllReviews,
  createReview,
} from "../controllers/reviews.controller.js";

const router = express.Router();

router.get("/", getAllReviews);
router.post("/", verifyToken, createReview);

export default router;
