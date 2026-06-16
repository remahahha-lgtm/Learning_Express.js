import pool from '../dbContext/db.js';

const getUsers = async (req, res, next) =>
{
    const users = await pool.query('SELECT * FROM Users ORDER BY ID');
    const limit = parseInt(req.query.limit);
    if(Number.isInteger(limit) && limit>0){
        const limitUsers = users.rows.slice(0, limit);
        res.status(200).json(limitUsers);
        return;
    }

    res.status(200).json(users.rows);
}

const getUserById = async (req, res, next)=>
{
    const Id = parseInt(req.params.Id);

    if (isNaN(Id)) {
    const error = new Error("Invalid user ID.");
    error.status = 400;
    return next(error);
}
    const user = await pool.query('SELECT * FROM Users WHERE ID = $1', [Id]);
    if(user.rowCount === 0){
        const error = new Error(`User with ID = ${Id} isn't found!`);
        error.status = 404;
        return next(error);
    }

    res.status(200).json(user.rows[0]);
}

const createUser = async (req, res, next) =>
{
    const {username} = req.body;
    if(!username){
        const error = new Error("Username can't be null");
        error.status = 400;
        return next(error);
    }
    const newUser = {
        username
    };
    const result = await pool.query("INSERT INTO Users(Name) VALUES($1) RETURNING *", [username]);
    res.status(201).json(result.rows[0]);
}

const updateUser = async (req, res, next) =>
{
    const Id = parseInt(req.params.Id);
    if(!Number.isInteger(Id) || Id<=0){
        const error = new Error('Invalid Id');
        error.status = 400;
        return next(error);
    }
    const user = await pool.query("SELECT * FROM Users WHERE ID = $1", [Id]);
    if(user.rowCount === 0){
        const error = new Error("User not found!")
        error.status = 404;
        return next(error);
    }
    const {username} = req.body;
    if(!username){
        const error = new Error("Username can't be null");
        error.status = 400;
        return next(error);
    }
    const updatedUser = await pool.query("UPDATE Users set Name =$1 WHERE ID = $2 RETURNING *", [username, Id])
    res.status(200).json(updatedUser.rows[0]);
}

const deleteUser = async (req, res, next) =>{
    const Id = parseInt(req.params.Id);
    if(!Number.isInteger(Id) || Id<=0){
        const error = new Error('Invalid Id');
        error.status = 400;
        return next(error);
    }

        const result = await pool.query(
        "DELETE FROM Users WHERE ID = $1",
        [Id]
    );

    if (result.rowCount === 0) {
        const error = new Error("User not found!");
        error.status = 404;
        return next(error);
    }

    res.status(200).json({ message: "User deleted successfully" });
}

export { getUsers, getUserById, createUser, updateUser, deleteUser };