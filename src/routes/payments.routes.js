import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import {
  createPaymentIntent,
  savePayment,
  getUserPayments,
} from "../controllers/payments.controller.js";

const router = express.Router();

router.post("/create-payment-intent", verifyToken, createPaymentIntent);
router.post("/save-payment", verifyToken, savePayment);
router.get("/my-payments", verifyToken, getUserPayments);

export default router;
