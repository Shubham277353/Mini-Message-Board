const pool = require("./pool");

async function getAllUser() {
    const {rows} = await pool.query("SELECT * FROM message_board");
    return rows;
}