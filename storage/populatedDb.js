#! /usr/bin/env node

const { Client } = require("pg");

const SQL = `
CREATE TABLE IF NOT EXISTS Message_Board (
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
username VARCHAR(255),
message VARCHAR(255)
);

INSERT INTO Message_Board (username, message)
VALUES('goluboi', 'Sample message')
`;

const dbUrl = process.env.DATABASE_URL;

async function main() {
  console.log("seeding...");
  console.log("DB URL exists:", !!dbUrl);

  const client = new Client({
    connectionString: dbUrl,
    ssl: true,
  });

  try {
    await client.connect();
    await client.query(SQL);
    console.log("done");
  } catch (err) {
    console.error("Database error:", err);
  } finally {
    await client.end();
  }
}

main();
