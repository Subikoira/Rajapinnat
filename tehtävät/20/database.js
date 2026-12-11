require('dotenv').config();
const mysql = require('mysql2');
const connection = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'xxxx',
    database: 'kirjasto',
    allowPublicKeyRetrieval: true
});

module.exports = connection;