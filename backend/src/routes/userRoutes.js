import { Router } from "express";
import { changeMyPassword, getMyAccount, updateMyAccount } from "../controllers/accountController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);
router.get("/me", getMyAccount);
router.patch("/me", updateMyAccount);
router.patch("/me/password", changeMyPassword);
export default router;
