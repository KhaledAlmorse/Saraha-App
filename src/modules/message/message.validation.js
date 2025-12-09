import Joi from "joi";
import { isValidObjectId } from "../../middlware/validation.middlware.js";

export const sendMessage = Joi.object({
  content: Joi.string().required(),
  receiver: Joi.custom(isValidObjectId).required(),
}).required();

export const getOneMessage = Joi.object({
  id: Joi.custom(isValidObjectId).required(),
}).required();

export const flags = {
  inbox: "inbox",
  outbox: "outbox",
};

export const getAllMessage = Joi.object({
  flag: Joi.string()
    .valid(...Object.values(flags))
    .required(),
}).required();

export const updateMessage = Joi.object({
  id: Joi.custom(isValidObjectId).required(),
  content: Joi.string(),
}).required();

export const deleteMessage = Joi.object({
  id: Joi.custom(isValidObjectId).required(),
}).required();
