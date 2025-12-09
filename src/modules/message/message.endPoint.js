import { roles } from "../../DB/model/user.model.js";

const endPoints = {
  sendMessage: [roles.user],
  getOneMessage: [roles.user],
  getAllMessage: [roles.user],
  updateMessage: [roles.user],
  deleteMessage: [roles.user],
};

export default endPoints;
