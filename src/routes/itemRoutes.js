// Router barang mengelompokkan seluruh endpoint /api/items.
import { Router } from "express";
import * as controller from "../controllers/itemController.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import { validateId, validateItem } from "../middlewares/validator.js";

const router = Router();
router.get("/", asyncHandler(controller.getItems));
router.get("/:id", validateId, asyncHandler(controller.getItemById));
router.post("/", validateItem, asyncHandler(controller.createItem));
router.put("/:id", validateId, validateItem, asyncHandler(controller.updateItem));
router.delete("/:id", validateId, asyncHandler(controller.deleteItem));
export default router;
