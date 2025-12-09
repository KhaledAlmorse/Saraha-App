//* Auth Services
import User from "../../DB/model/user.model.js";

import { asyncHandler } from "../../utils/errorHandling/asyncHandler.js";
import { emailEmitter } from "../../utils/emails/email.event.js";
import { compareHash, hash } from "../../utils/hashing/hash.js";
import { generateToken, verifyToken } from "../../utils/token/token.js";
import { encrypt } from "../../utils/encryption/encryption.js";

export const register = asyncHandler(async (req, res, next) => {
  //* Create User
  const user = await User.create({
    ...req.body,

    //*hash password
    password: hash({ plainText: req.body.password }),
    //* encrypt phone
    phone: encrypt({ plainText: req.body.phone }),
  });

  //* Send Email Event
  emailEmitter.emit("sendEmail", req.body.email);

  return res.status(201).json({ sucess: true, result: user });
});

export const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  //*check user existence
  const user = await User.findOne({ email });
  if (!user) return next(new Error(`Invalid email`, { cause: 400 }));

  //* check account is active or not
  if (!user.isAcctivated)
    return next(
      new Error(`You must to acctivate your account first`, { cause: 500 })
    );

  //*check password
  if (!compareHash({ plainText: password, hash: user.password }))
    return next(new Error(`Invalid password`, { cause: 400 }));

  user.isLoggedIn = true;
  user.freezed = false;
  await user.save();

  //* generate token
  const token = generateToken({ payload: { id: user._id, email: user.email } });

  return res
    .status(200)
    .json({ sucess: true, message: "Succsess Login!", token });
});

export const acctivateAccount = asyncHandler(async (req, res, next) => {
  const { token } = req.params;
  const { email } = verifyToken({ token });

  const user = await User.findOne({ email });
  if (!user) {
    return next(new Error(`Doucument Not found`, { cause: 400 }));
  }

  user.isAcctivated = true;
  await user.save();
  return res.status(200).json({ sucess: true, message: "try to login" });
});
