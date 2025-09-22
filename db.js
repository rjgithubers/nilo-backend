const mysql = require("serverless-mysql");

const db = mysql({
  config: {
    host: "localhost",
    database: "section_a",
    user: "root",
    password: "",
    port: 3306
  }
})

module.exports = db;