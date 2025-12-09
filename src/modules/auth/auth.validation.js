import Joi from "joi";
import { genders } from "../../DB/model/user.model.js";
import { Schema } from "mongoose";

//* validate, schema
export const register = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
  confirmPassword: Joi.string().valid(Joi.ref("password")).required(),
  userName: Joi.string().min(5).max(15).required(),
  phone: Joi.string().required(),
  gender: Joi.string().valid(...Object.values(genders)),
}).required();

export const login = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
}).required();
