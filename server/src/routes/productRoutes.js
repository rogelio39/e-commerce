import express from "express";
import { getProducts, getProductById, createProduct } from "../controllers/productController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", protect, createProduct); // Solo usuarios autenticados pueden crear

export default router;
