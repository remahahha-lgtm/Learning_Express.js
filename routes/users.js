import express from "express";
import {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
} from '../Controller/userController.js';

const router = express.Router();

router.get('/', getUsers);

router.get('/:Id', getUserById);

router.post('/', createUser);

router.put('/:Id', updateUser);

router.delete('/:Id', deleteUser);

export default router;