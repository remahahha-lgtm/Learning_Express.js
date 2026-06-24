import db from "../models/index.js";
const { Post } = db;

const GetAllPosts = async (userId, limit) => {
  const options = {};

  if (userId) options.where = { userId };
  if (Number.isInteger(limit) && limit > 0) options.limit = limit;

  return await db.Post.findAll(options);
};

const GetPostById = async (Id) => {
  const post = await db.Post.findByPk(Id);
  if (post) {
    return post;
  }
  const error = new Error(`Post with Id: ${Id} not found`);
  error.status = 404;
  throw error;
};

const GetPostsByUserId = async (userId) => {
  const posts = await db.Post.findAll({ where: { userId } });

  if (posts.length === 0) {
    const error = new Error(`No posts found for user with Id: ${userId}`);
    error.status = 404;
    throw error;
  }

  return posts;
};

const CreatePost = async (userid, title) => {
  if (!title) {
    const error = new Error(`Title is required`);
    error.status = 400;
    throw error;
  }
  const result = await db.Post.create({ title, userId: userid });
  return result;
};

const UpdatePost = async (Id, title) => {
  if (!title) {
    const error = new Error("Title is required");
    error.status = 400;
    throw error;
  }

  const [affectedRows] = await Post.update({ title }, { where: { id: Id } });

  if (affectedRows === 0) {
    const error = new Error(`Post with Id: ${Id} not found`);
    error.status = 404;
    throw error;
  }

  return await db.Post.findByPk(Id);
};

const DeletePost = async (Id) => {
  const deletedRows = await Post.destroy({ where: { id: Id } });
if (deletedRows === 0) {
  const error = new Error(`Post with Id: ${Id} not found`);
  error.status = 404;
  throw error;
}
return { message: "Post deleted" };
};

export { GetAllPosts, GetPostById, GetPostsByUserId, CreatePost, UpdatePost, DeletePost };
