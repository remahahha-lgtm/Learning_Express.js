import db from "../models/index.js";
const { User } = db;

const GetAllUsers = async (limit) => {
  const options = {};

  if (Number.isInteger(limit) && limit > 0) {
    options.limit = limit;
  }

  return await User.findAll(options);
};

const GetUserById = async (id) => {
  if (isNaN(id)) {
    const error = new Error("Invalid user ID.");
    error.status = 400;
    throw error;
  }
  const user = await User.findByPk(id);
  if (!user) {
    const error = new Error(`User with ID = ${id} isn't found!`);
    error.status = 404;
    throw error;
  }

  return user;
};

const CreateUser = async (username) => {
  if (!username) {
    const error = new Error("Username can't be null");
    error.status = 400;
    throw error;
  }
  const result = await User.create({ name: username });
  return result;
};

const UpdateUser = async (id, username) => {
  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid Id");
    error.status = 400;
    throw error;
  }
  const [affectedRows] = await User.update({name:username}, {where:{id:id}});

  if (affectedRows === 0) {
  const error = new Error(`User with Id: ${id} not found`);
  error.status = 404;
  throw error;
}
return await Post.findByPk(Id);
};

const DeleteUser = async (id) => {
  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid Id");
    error.status = 400;
    throw error;
  }

  const result = await User.destroy({ where: { id } });

  if (result === 0) {
    const error = new Error("User not found!");
    error.status = 404;
    throw error;
  }

  return { message: `User with id ${id} deleted` };
};

export { GetAllUsers, GetUserById, CreateUser, UpdateUser, DeleteUser };
