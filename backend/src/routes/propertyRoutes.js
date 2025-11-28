import { Router } from "express";
import {
  getProperties,
  getAllProperties,
  getMyProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty
} from "../controllers/propertyController.js";

import { authRequired } from "../middlewares/validateToken.js";

const router = Router();

router.get("/", getProperties);
router.get("/all", getAllProperties);
router.get("/my", authRequired, getMyProperties);
router.get("/:id", getPropertyById);
router.post("/", authRequired, createProperty);
router.put("/:id", authRequired, updateProperty);
router.delete("/:id", authRequired, deleteProperty);

export default router;
