const { Router } = require("express");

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


indexRouter.get("/", (req, res) => {
  res.render("index", { title: "Mini Messageboard", messages: messages });
});

indexRouter.get("/new", (req, res) => {
  res.render("form");
});

indexRouter.post("/new", (req, res) => {
  const {user, text}= req.body;
  console.log(text, user);
  messages.push({ text: text, user: user, added: today.toDateString()});
  res.redirect("/");
});

indexRouter.get("/message/:id", (req, res)=> {
  const message = messages[req.params.id];
  res.render("message", {message: message}); 
})

module.exports = { indexRouter };
