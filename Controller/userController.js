import {
  GetAllUsers,
  GetUserById,
  CreateUser,
  UpdateUser,
  DeleteUser
} from "../Service/userService.js";

const getUsers = async (req, res, next) => {
  const limit = parseInt(req.query.limit);
  try {
    const result = await GetAllUsers(limit);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

const getUserById = async (req, res, next) => {
  const Id = parseInt(req.params.Id);

  try {
    const result = await GetUserById(Id);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

const createUser = async (req, res, next) => {
  const { name } = req.body;
  try {
    const result = await CreateUser(name);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

const updateUser = async (req, res, next) => {
  const Id = parseInt(req.params.Id);
  const { name } = req.body;
  try{
    const result = await UpdateUser(Id, name);
    res.status(200).json(result);
  }
  catch(err){
    next(err);
  }
};

const deleteUser = async (req, res, next) => {
  const Id = parseInt(req.params.Id);
  try{
    const result = await DeleteUser(Id);
    res.status(200).json(result);
  }
catch(err){
    next(err);
}
};

export { getUsers, getUserById, createUser, updateUser, deleteUser };
