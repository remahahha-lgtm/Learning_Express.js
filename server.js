import express from "express";
import path from "path";
import postRouter from "./routes/posts.js";
import userRouter from "./routes/users.js";
import logger from "./Middleware/logger.js";
import errorHandler from "./Middleware/errorHandler.js";
import notFound from "./Middleware/notFound.js";
import pool from "./dbContext/db.js";
const PORT = process.env.PORT || 3000;
const app = express();

pool
  .connect()
  .then(() => console.log("Connected to Postgresql"))
  .catch((err) => console.log(err));
//Setup static
// app.use(express.static(path.join(__dirname, 'public')));

// const homePage = (req, res) => {
//   const filePath = path.join(__dirname, 'public', 'index.html');
//   res.sendFile(filePath, (err) => {
//     if (err) {
//       console.error(err);
//       res.status(500).send('Error loading page');
//     }
//   });
// };

// app.get('/', homePage);
//Body Parser Middleware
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
