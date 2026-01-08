import express from "express";
import { auth } from "../middleware/authMiddleware.js";
import {
  addReview,
  myReviews,
  deleteReview,
} from "../controllers/reviewController.js";

const router = express.Router();

router.post("/", auth, addReview);
router.get("/my", auth, myReviews);
router.delete("/:id", auth, deleteReview);

export default router;
