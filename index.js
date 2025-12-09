import express from "express";
import dotenv from "dotenv";
import bootsrap from "./src/app.controller.js";

dotenv.config();
const app = express();
const port = process.env.PORT;

await bootsrap(app, express);

app.listen(port, () => {
  console.log(`App Running on port ${port}`);
});
