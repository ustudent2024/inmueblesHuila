import { Router } from "express";
import { getUserProfile, updateUserProfile } from "../controllers/userController.js";
import { authRequired } from "../middlewares/validateToken.js";

const router = Router();

router.get("/profile", authRequired, getUserProfile);
router.put("/profile", authRequired, updateUserProfile);

export default router;