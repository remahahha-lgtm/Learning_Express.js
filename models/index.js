import { Sequelize, DataTypes } from "sequelize";
import { readdirSync } from "fs";
import { join, dirname, basename } from "path";
import { fileURLToPath, pathToFileURL } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DbPass = process.env.DbPassword;
const DbName = process.env.DbName;

const sequelize = new Sequelize(DbName, "postgres", DbPass, {
  host: "localhost",
  port: 5433,
  dialect: "postgres",
});

const db = {};

const files = readdirSync(__dirname).filter(
  (file) =>
    file !== basename(__filename) &&
    file.slice(-3) === ".js" &&
    !file.includes(".test.js")
);

for (const file of files) {
  const { default: defineModel } = await import(pathToFileURL(join(__dirname, file)).href);
  const model = defineModel(sequelize, DataTypes);
  db[model.name] = model;
}
console.log('Loaded models:', Object.keys(db));

Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;