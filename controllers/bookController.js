const db = require('../config/db');

// API GET: Menampilkan semua buku
exports.getBooks = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM books');
        res.status(200).json({
            message: "Berhasil mengambil data buku",
            data: rows
        });
    } catch (err) {
        res.status(500).json({ message: "Gagal mengambil data", error: err.message });
    }
};

// API POST: Menambah buku baru
exports.addBook = async (req, res) => {
    const { title, author, price, stock } = req.body;
    try {
        await db.query(
            'INSERT INTO books (title, author, price, stock) VALUES (?, ?, ?, ?)',
            [title, author, price, stock]
        );
        res.status(201).json({ message: "Buku berhasil ditambahkan!" });
    } catch (err) {
        res.status(500).json({ message: "Gagal menambah buku", error: err.message });
    }
};