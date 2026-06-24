import dotenv from "dotenv";

dotenv.config();

const DbPass = process.env.DbPassword;
const DbName = process.env.DbName;


export default {
  development: {
    username: "postgres",
    password: DbPass,
    database: DbName,
    host: "localhost",
    port: 5433,
    dialect: "postgres"
  }
};