const mysql = require("mysql2/promise");

const config = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
};
const database = process.env.DB_NAME || "bus_booking";

// A pool reuses connections and releases them after each query
const pool = mysql.createPool({ ...config, database, connectionLimit: 10 });

async function initDatabase() {
  const connection = await mysql.createConnection(config);
  try {
    await connection.query("CREATE DATABASE IF NOT EXISTS ??", [database]);
  } finally {
    await connection.end();
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE
    )`);
}

module.exports = { pool, initDatabase };
