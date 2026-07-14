const { Router } = require("express");
const {
  getAllMessages,
  getMessageForm,
  createNewMessage,
  getMessage,
} = require("../controllers/indexController");

const indexRouter = Router();

indexRouter.get("/", getAllMessages);
indexRouter.get("/new", getMessageForm);
indexRouter.post("/new", createNewMessage);
indexRouter.get("/messages/:index", getMessage);

module.exports = indexRouter;
