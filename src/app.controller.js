//*
import authRouter from "./modules/auth/auth.controller.js";
import userRouter from "./modules/user/user.controller.js";
import messageRouter from "./modules/message/message.cotroller.js";
import dbConnection from "./DB/dbconnection.js";
import { globalErrorHandler } from "./utils/errorHandling/globalErrorHandling.js";
import { notFoundHandler } from "./utils/errorHandling/notFoundHandler.js";

const bootsrap = async (app, express) => {
  //* db connection
  await dbConnection();
  //* data parser
  app.use(express.json());

  //* Mount Route
  app.use("/auth", authRouter);
  app.use("/user", userRouter);
  app.use("/message", messageRouter);

  //* Error Handler
  app.all("*name", notFoundHandler);
  app.use(globalErrorHandler);
};

export default bootsrap;
