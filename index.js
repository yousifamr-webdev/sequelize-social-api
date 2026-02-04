import dotenv from "dotenv";
import path from "path";
import express from "express";
import bootstrap from "./src/app.controller.js";

dotenv.config({ path: path.resolve("./src/config/dev.env") });
const app = express();
const PORT = process.env.PORT || 4500;

bootstrap(app, express);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
