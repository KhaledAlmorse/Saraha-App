import mongoose from "mongoose";

//* message Schema

const messageSchema = new mongoose.Schema(
  {
    content: { type: String, required: true },
    sender: { type: mongoose.Types.ObjectId, ref: "User", required: true },
    receiver: { type: mongoose.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

//* message Model

const Message = mongoose.model("Message", messageSchema);

export default Message;
