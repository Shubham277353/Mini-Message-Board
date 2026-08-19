const pool = require("./pool");

async function getAllUser() {
    const {rows} = await pool.query("SELECT * FROM message_board");
    return rows;
}

async function newMessage(user, message) {
    await pool.query("INSERT INTO message_board (username, message) VALUES ($1, $2)", [user, message]);
}

async function showMessage(id) {
    const {rows} = await pool.query("SELECT * FROM message_board WHERE id=$1", [id]);
    return rows[0];  
}

module.exports = {
    getAllUser,
    newMessage,
    showMessage,
}