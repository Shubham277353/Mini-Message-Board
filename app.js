const express = require('express');
const app = express();
const path = require("node:path");
const { indexRouter } = require('./router/indexRouter');

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true }));

app.use("/", indexRouter);

app.listen(Number(process.env.PORT), ()=> {
    console.log(`Server running at http://localhost:${process.env.PORT}`);
})