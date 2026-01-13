const { Pool } = require("pg");

const pool = new Pool({
  host: "localhost",
  user: "bike",
  password: "bike",
  database: "bikedb",
  port: 5432,
});

module.exports = pool;
// Có poll từ pg