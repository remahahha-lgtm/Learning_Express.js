import express from "express";
import {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  getPostsByUserId
} from "../Controller/postController.js";
const router = express.Router();

router.get("/", getPosts);

router.get("/:id", getPostById);
router.get("/user/:userId", getPostsByUserId);
//Create a new post
router.post("/", createPost);

//Update a post
router.put("/:id", updatePost);

//Delete a post
router.delete("/:id", deletePost);

export default router;
