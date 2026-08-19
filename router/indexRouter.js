const { Router } = require("express");
const usersController = require("../controller/usersController");
const {validateUser} = require("../validator");

const indexRouter = Router();

const today = new Date();

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: today.toDateString(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: today.toDateString(),
  },
];

indexRouter.get("/", usersController.getAllMessages);

indexRouter.get("/new", (req, res) => {
  res.render("form");
});


indexRouter.post("/new", validateUser, usersController.createMessagePost);

indexRouter.get("/message/:id", usersController.showMessageGet);

indexRouter.get("/message/:id", (req, res) => {
  const message = messages[req.params.id];
  res.render("message", { message: message });
});

module.exports = { indexRouter };
