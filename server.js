import express from "express";
import path from "path";
import postRouter from "./routes/posts.js";
import userRouter from "./routes/users.js";
import logger from "./Middleware/logger.js";
import errorHandler from "./Middleware/errorHandler.js";
import notFound from "./Middleware/notFound.js";
// import pool from "./dbContext/db.js";
import config from "./config/config.js";
const PORT = process.env.PORT || 3000;
import db from "./models/index.js";
const app = express();

try {
  await db.sequelize.authenticate();
  console.log("Connected to PostgreSQL");
} catch (err) {
  console.error("Connection failed:", err);
}
await db.sequelize.sync();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
//Register Logger
app.use(logger);

//ROUTES
app.use("/api/posts", postRouter);
app.use("/api/users", userRouter);

//Handle 404 Not Found
app.use(notFound);

//Register Error Handl  er
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
