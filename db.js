const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

async function getAllMessages() {
  return messages;
}

async function createNewMessage(user, text) {
  return messages.push({ text: text, user: user, added: new Date() });
}

async function getMessage(index) {
  return messages[index];
}

module.exports = { getAllMessages, createNewMessage, getMessage };
