import Express from "express";

import { createCategory, deleteCategory, getCategoryById, getCategories, updateCategory } from "../controllers/categoryController.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Express.Router();

router.get("/", getCategories);
router.post("/", authenticate, createCategory);
router.get("/:id", getCategoryById);
router.put("/:id", authenticate, updateCategory);
router.delete("/:id", authenticate, deleteCategory);

export default router;