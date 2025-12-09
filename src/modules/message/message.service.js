import { asyncHandler } from "../../utils/errorHandling/asyncHandler.js";
import Message from "../../DB/model/message.model.js";
import User from "../../DB/model/user.model.js";
import { flags } from "./message.validation.js";

export const sendMessage = asyncHandler(async (req, res, next) => {
  const { content, receiver } = req.body;
  //* check receiver existence

  const user = await User.findById(receiver);
  if (!user) return next(new Error(`Receiver not found!`, { cause: 400 }));

  //* create message
  await Message.create({
    content,
    sender: req.user._id,
    receiver,
  });

  return res.status(201).json({ sucess: true, message: "send Message " });
});

export const getAllMessage = asyncHandler(async (req, res, next) => {
  const { flag } = req.query;

  if (flag == flags.inbox) {
    const message = await Message.find({ sender: req.user._id });
    return res.status(200).json({ sucess: true, results: message });
  }
  if (flag == flags.outbox) {
    const message = await Message.find({ receiver: req.user._id });
    return res.status(200).json({ sucess: true, results: message });
  }
});

export const getOneMessage = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { user } = req;
  const message = await Message.findById(id).populate([
    { path: "sender", select: "userName email" },
    { path: "receiver", select: "userName email" },
  ]);
  if (!message)
    return next(new Error(`there is no message for this id`, { cause: 400 }));

  if (
    message.receiver._id.toString() == user._id.toString() ||
    message.sender._id.toString() == user._id.toString()
  )
    return res.status(200).json({ sucess: true, result: message });
  return next(new Error(`not authorized!`, { cause: 401 }));
});

export const updateMessage = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { user } = req;
  const message = await Message.findByIdAndUpdate(
    id,
    {
      content: req.body.content,
    },
    { new: true }
  );
  if (!message)
    return next(new Error(`there is no message for this id`, { cause: 400 }));

  if (message.sender.toString() != user._id.toString())
    return next(
      new Error(`not Authorized to update this message`, { cause: 404 })
    );

  return res.status(200).json({ sucess: true, result: "updated Sucessfully!" });
});

export const deleteMessage = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { user } = req;
  const message = await Message.findByIdAndDelete(id);
  if (!message)
    return next(new Error(`there is no message for this id`, { cause: 400 }));

  if (message.sender.toString() != user._id.toString())
    return next(
      new Error(`not Authorized to delete this message`, { cause: 404 })
    );

  return res.status(200).json({ sucess: true, result: "deleted Sucessfully!" });
});
