// Router utama menyatukan route resource agar app.js tetap ringkas.
import { Router } from "express";
import itemRoutes from "./itemRoutes.js";
import categoryRoutes from "./categoryRoutes.js";

const router = Router();
router.get("/health", (req, res) => res.json({ success: true, message: "API inventaris siap." }));
router.use("/items", itemRoutes);
router.use("/categories", categoryRoutes);
export default router;
