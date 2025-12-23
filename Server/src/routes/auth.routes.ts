import { Router } from "express";
import { authController } from "../controllers/auth.controller";
import { protect } from "../middleware/auth.middleware";

const router = Router();

router.route("/register").post(authController.registerUser);
router.route("/login").post(authController.loginUser),
router.route("/logout").get(protect,authController.logoutUser)
// router.route("/refresh-token").post(authController.refreshToken);
router.route("/forget-password").post(authController.forgotPassword);
router.route("/reset-password").post(authController.resetPassword)

export default router

