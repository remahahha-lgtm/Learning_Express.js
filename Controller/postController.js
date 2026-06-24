import {
  GetAllPosts,
  GetPostById,
  CreatePost,
  UpdatePost,
  DeletePost,
  GetPostsByUserId
} from "../Service/postService.js";
//get all posts with optional limit query parameter
//route: GET /api/posts?limit={}
const getPosts = async (req, res, next) => {
  try {
    const userId = req.query.userId ? Number(req.query.userId) : null;
    const limit = req.query.limit ? Number(req.query.limit) : null;
    const posts = await GetAllPosts(userId, limit);
    res.status(200).json(posts);
  } catch (err) {
    next(err);
  }
};

//get post by id
//route: GET /api/posts/:id
const getPostById = async (req, res, next) => {
  const Id = parseInt(req.params.id);
  try {
    const result = await GetPostById(Id);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

const getPostsByUserId = async (req, res, next) => {
  try {
    const posts = await postService.GetPostsByUserId(req.params.userId);
    res.json(posts);
  } catch (err) {
    next(err);
  }
};

//create post
//route: POST   /api/posts
const createPost = async (req, res, next) => {
  const { userId, title } = req.body;
  try {
    const result = await CreatePost(userId, title);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

//update post
//route: PUT    /api/posts/:id
const updatePost = async (req, res, next) => {
  const id = parseInt(req.params.id);
  const { title } = req.body;

  try {
    const result = await UpdatePost(id, title);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

//delete post by id
//route: DELETE     api/posts/:id
const deletePost = async (req, res, next) => {
  const id = parseInt(req.params.id);

  try {
    const result = await DeletePost(id);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

export { getPosts, getPostById, createPost, updatePost, deletePost, getPostsByUserId };
