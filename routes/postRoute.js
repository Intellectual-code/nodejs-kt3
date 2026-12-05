import express from "express";
import postController from "../controllers/postController.js";
const router = express.Router();
router.get("/post1/:id", postController.getPost1)
router.get("/post", postController.getPost)
router.post("/create" , postController.CreatePost )
router.delete("/delete/:id" , postController.DeletePost )
router.patch("/update/:id", postController.PatchPost)
export default router;