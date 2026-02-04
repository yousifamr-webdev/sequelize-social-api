import dotenv from "dotenv";
import { userRouter, postRouter, commentRouter } from "./Modules/index.js";
import { connectDB, syncTables } from "./DB/connection.js";
import { UserModel } from "./DB/Models/user.model.js";
import { PostModel } from "./DB/Models/post.model.js";
import { CommentModel } from "./DB/Models/comment.model.js";
dotenv.config({ path: "./config/dev.env" });

const bootstrap = async (app, express) => {
  app.use(express.json());
  await connectDB();
  await syncTables();
  app.use("/users", userRouter);
  app.use("/posts", postRouter);
  app.use("/comments", commentRouter);

  // Not found Handler
  app.all("/*dummy", (req, res, next) => {
    res.status(400).json({ message: "Handler not found!" });
  });
};

export default bootstrap;
