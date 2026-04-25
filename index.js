const express = require('express');
const app = express();
const bookRoutes = require('./routes/bookRoutes');

app.use(express.json()); // Supaya aplikasi bisa baca data format JSON

// Gunakan route yang sudah dibuat
app.use('/api', bookRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server jalan di http://localhost:${PORT}`);
});