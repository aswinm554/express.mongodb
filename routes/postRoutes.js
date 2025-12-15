import { Router } from "express";
import {
  createUser,
  getUsers,
  updateUser,
  deleteUser
} from "../controllers/postController.js";

const router = Router();

router.post("/addPosts", createUser);
router.get("/getPosts", getUsers);            
router.patch("/post/:id", updateUser);
router.delete("/delPosts/:id", deleteUser);

export default router;