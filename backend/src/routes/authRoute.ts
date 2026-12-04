import { Router } from "express";
import { register, userList, deleteUser, updateUser, userDetail, login } from "../controllers/authController.js";
import { requireAdmin, verifyToken } from "../middleware/auth.middleware.js";
import { validateMiddleware } from "../middleware/validate.middleware.js"
import { CreateUserSchema, UpdateUserSchema } from "../types/user.schema.js"

const router = Router();

// Auth
router.post("/login", login);
router.post("/register", validateMiddleware(CreateUserSchema), register);

// User management
router.get("/", verifyToken, requireAdmin, userList);
router.get("/:id", verifyToken, requireAdmin, userDetail);
router.put("/:id", verifyToken, requireAdmin, validateMiddleware(UpdateUserSchema), updateUser);
router.delete("/:id", verifyToken, requireAdmin, deleteUser);

export default router;