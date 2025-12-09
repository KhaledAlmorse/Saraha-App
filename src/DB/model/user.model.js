import mongoose from "mongoose";

export const genders = {
  male: "male",
  female: "female",
};

export const roles = {
  user: "user",
  admin: "admin",
};

//*User Schema
const userSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      minlength: 5,
      maxlength: 15,
      unique: true,
      required: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: [true, "Email Already Existed!"],
      lowercase: true,
      match: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    isAcctivated: {
      type: Boolean,
      default: false,
    },
    phone: { type: String, required: true },
    gender: { type: String, enum: Object.values(genders) },
    role: { type: String, enum: Object.values(roles), default: roles.user },
    isLoggedIn: { type: Boolean, default: false },
    freezed: { type: Boolean, default: false },
  },
  { timestamps: true, requierd: true }
);

//*User Model
const User = mongoose.model("User", userSchema);

export default User;
