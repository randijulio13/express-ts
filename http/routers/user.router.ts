import { Router } from "express";
import UserController from "@/http/controllers/user.controller";

const router = Router();

router.get("/", UserController.getAllUsers);
router.get("/:id", UserController.getUserById);

export default router;
