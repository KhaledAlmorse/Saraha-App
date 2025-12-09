import { Router } from "express";
import * as authSerivce from "./auth.service.js";
import validation from "../../middlware/validation.middlware.js";
import * as authSchemas from "../auth/auth.validation.js";

const router = Router();

//* register
router.post(
  "/register",
  validation(authSchemas.register),
  authSerivce.register
);
//* login
router.post("/login", validation(authSchemas.login), authSerivce.login);

//* acctivate account
router.get("/acctivate_account/:token", authSerivce.acctivateAccount);

export default router;
