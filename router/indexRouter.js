const { Router } = require("express");
const usersController = require("../controller/usersController");
const { body, validationResult } = require("express-validator");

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

const validateUser = [
  body("user").trim().notEmpty().withMessage("Must not be empty"),
  body("text").trim().notEmpty().withMessage("Must not be empty"),
];

indexRouter.post("/new", validateUser, (req, res) => {

  const errors = validationResult(req);

  if(!errors.isEmpty()){
    return res.status(400).json(errors.array());
  }

  const { user, text } = req.body;
  console.log(text, user);
  messages.push({ text: text, user: user, added: today.toDateString() });
  res.redirect("/");
});

indexRouter.get("/message/:id", (req, res) => {
  const message = messages[req.params.id];
  res.render("message", { message: message });
});

module.exports = { indexRouter };
