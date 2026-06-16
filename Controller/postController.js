import pool from "../dbContext/db.js";
//get all posts with optional limit query parameter
//route: GET /api/posts?limit={}
const getPosts = async (req, res, next) => {
  const limit = parseInt(req.query.limit);
  if (!isNaN(limit) && limit > 0) {
    const posts = await pool.query("SELECT * FROM posts ORDER BY id LIMIT $1", [
      limit,
    ]);
    res.status(200).json(posts.rows);
  } else {
    const posts = await pool.query("SELECT * FROM posts ORDER BY id");
    res.status(200).json(posts.rows);
  }
};

//get post by id
//route: GET /api/posts/:id
const getPostById = async (req, res, next) => {
  const id = parseInt(req.params.id);
  const post = await pool.query("SELECT * FROM posts WHERE id = $1", [id]);
  if (post.rows[0]) {
    return res.status(200).json(post.rows[0]);
  }
  const error = new Error(`Post with Id: ${id} not found`);
  error.status = 404;
  return next(error);
};

//create post
//route: POST   /api/posts
const createPost = async (req, res, next) => {
  const { title } = req.body;
  if (!title) {
    const error = new Error(`Title is required`);
    error.status = 400;
    return next(error);
  }
  const newPost = {
    title: title,
  };
  const result = await pool.query(
    "INSERT INTO posts(title) VALUES($1) RETURNING *",
    [title],
  );

  res.status(201).json(result.rows[0]);
};

//update post
//route: PUT    /api/posts/:id
const updatePost = async (req, res, next) => {
  console.log(req.body);
  const id = parseInt(req.params.id);
  const { title } = req.body;

  if (!title) {
    const error = new Error("Title is required");
    error.status = 400;
    return next(error);
  }

  const result = await pool.query(
    "UPDATE posts SET title = $1 WHERE id = $2 RETURNING *",
    [title, id],
  );

  if (result.rows.length === 0) {
    const error = new Error(`Post with Id: ${id} not found`);
    error.status = 404;
    return next(error);
  }

  res.status(200).json(result.rows[0]);
};

//delete post by id
//route: DELETE     api/posts/:id
const deletePost = async (req, res, next) => {
  const id = parseInt(req.params.id);

  const result = await pool.query(
    "DELETE FROM posts WHERE id = $1 RETURNING *",
    [id],
  );

  if (result.rows.length === 0) {
    const error = new Error(`Post with Id: ${id} not found`);
    error.status = 404;
    return next(error);
  }

  res.status(200).json({ message: "Post deleted" });
};

export { getPosts, getPostById, createPost, updatePost, deletePost };
