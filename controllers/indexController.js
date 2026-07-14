const db = require("../db");

async function getAllMessages(req, res, next) {
  try {
    const messages = await db.getAllMessages();
    res.render("index", { title: "Mini Messageboard", messages: messages });
  } catch (err) {
    next(err);
  }
}

function getMessageForm(req, res, next) {
  res.render("form");
}

async function createNewMessage(req, res, next) {
  try {
    const messages = await db.createNewMessage(
      req.body.user,
      req.body.messageText,
    );

    res.status(201).redirect("/");
  } catch (err) {
    next(err);
  }
}

async function getMessage(req, res, next) {
  const message = await db.getMessage(req.params.index);

  res.render("message", { message });
}

module.exports = {
  getAllMessages,
  getMessageForm,
  createNewMessage,
  getMessage,
};
