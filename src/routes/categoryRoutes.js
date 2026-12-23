// Router kategori mengelompokkan endpoint /api/categories.
import { Router } from "express";
import * as controller from "../controllers/categoryController.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import { validateCategory, validateId } from "../middlewares/validator.js";

const router = Router();
router.get("/", asyncHandler(controller.getCategories));
router.get("/:id", validateId, asyncHandler(controller.getCategoryById));
router.post("/", validateCategory, asyncHandler(controller.createCategory));
router.put("/:id", validateId, validateCategory, asyncHandler(controller.updateCategory));
router.delete("/:id", validateId, asyncHandler(controller.deleteCategory));
export default router;
