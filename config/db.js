const mysql = require('mysql2');

// Membuat koneksi pool agar lebih stabil
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '', // Kosongkan jika tidak pakai password di XAMPP
    database: 'bookstore_db'
});

module.exports = pool.promise();
