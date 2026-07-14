const Express = require('express');
const app = Express();
const path = require("node:path");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];


app.get("/", (req, res) => {
  res.render("index", {title: "Mini Messageboard", messages: messages});
});

app.get("/new", (req, res) => {
  res.render("form")
});

app.listen(3000, ()=> {
    console.log("Server running at http://localhost:3000");
})