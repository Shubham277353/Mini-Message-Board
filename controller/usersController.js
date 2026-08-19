const db = require("../db/queries");
const {validationResult} = require("express-validator");

async function getAllMessages(req, res) {
    const messages = await db.getAllUser();
    console.log("Messages: ", messages);
    res.render("index", {title: "Mini Messageboard", messages: messages});
}

async function createMessagePost(req, res) {
    const errors = validationResult(req);

    if(!errors){
        return res.status(400).json(errors.array());
    }

    const {user, text} = req.body;
    console.log(text, user);
    await db.newMessage(user, text);
    res.redirect("/");
    
}

async function showMessageGet(req, res) {
    const message = await db.showMessage(req.params.id);
    res.render("message", {message: message});
}

module.exports = {
    getAllMessages,
    createMessagePost,
    showMessageGet,
}