import { Router } from "express";
import * as messageServices from "./message.service.js";
import isAuthenticated from "../../middlware/authentication.middlware.js";
import isAuthorized from "../../middlware/authorization.middlware.js";
import endPoints from "../message/message.endPoint.js";
import validation from "../../middlware/validation.middlware.js";
import * as messageSchemas from "../message/message.validation.js";

const router = Router();

router.post(
  "/",
  isAuthenticated,
  isAuthorized(endPoints.sendMessage),
  validation(messageSchemas.sendMessage),
  messageServices.sendMessage
);

router.get(
  "/",
  isAuthenticated,
  isAuthorized(endPoints.getAllMessage),
  validation(messageSchemas.getAllMessage),

  messageServices.getAllMessage
);

router.get(
  "/:id",
  isAuthenticated,
  isAuthorized(endPoints.getOneMessage),
  validation(messageSchemas.getOneMessage),
  messageServices.getOneMessage
);
router.patch(
  "/:id",
  isAuthenticated,
  isAuthorized(endPoints.updateMessage),
  validation(messageSchemas.updateMessage),
  messageServices.updateMessage
);
router.delete(
  "/:id",
  isAuthenticated,
  isAuthorized(endPoints.deleteMessage),
  validation(messageSchemas.deleteMessage),
  messageServices.deleteMessage
);

export default router;
