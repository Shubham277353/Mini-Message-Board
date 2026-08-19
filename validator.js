const {body} = require("express-validator");

const validateUser = [
    body("user")
    .trim()
    .notEmpty()
    .withMessage("Must not be empty"),

    body("text")
    .trim()
    .notEmpty()
    .withMessage("Must not be empty"),
];

module.exports = { validateUser };