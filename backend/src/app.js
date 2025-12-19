const express = require("express");
const sequelize = require("./config/database");

const app = express();

app.use(express.json());

// test db connection
sequelize.authenticate()
  .then(() => console.log("✅ Database connected"))
  .catch(err => console.error("❌ DB error:", err));

module.exports = app;
