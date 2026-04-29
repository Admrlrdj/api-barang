require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import Model
const Barang = require('./barang');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json()); // Parsing JSON body
app.use(express.urlencoded({ extended: true }));

// Koneksi ke MongoDB Cluster
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Berhasil terhubung ke MongoDB (db_barang)'))
    .catch((err) => console.error('❌ Gagal terhubung ke database:', err));

// ENDPOINT CRUD
// 1. CREATE: Menambah Barang Baru (POST)
app.post('/api/barang', async (req, res) => {
    try {
        const barangBaru = new Barang(req.body);
        const savedBarang = await barangBaru.save();
        res.status(201).json({ message: 'Barang berhasil ditambahkan', data: savedBarang });
    } catch (error) {
        res.status(400).json({ message: 'Gagal menambah barang', error: error.message });
    }
});

// 2. READ: Menampilkan Semua Barang (GET)
app.get('/api/barang', async (req, res) => {
    try {
        const semuaBarang = await Barang.find();
        res.status(200).json({ data: semuaBarang });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
    }
});

// 3. READ: Menampilkan Satu Barang berdasarkan ID (GET)
app.get('/api/barang/:id', async (req, res) => {
    try {
        const barang = await Barang.findById(req.params.id);
        if (!barang) return res.status(404).json({ message: 'Barang tidak ditemukan' });
        res.status(200).json({ data: barang });
    } catch (error) {
        res.status(500).json({ message: 'ID tidak valid', error: error.message });
    }
});

// 4. UPDATE: Mengubah Data Barang (PUT)
app.put('/api/barang/:id', async (req, res) => {
    try {
        const updatedBarang = await Barang.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true } // Mengembalikan data terbaru setelah diupdate
        );
        if (!updatedBarang) return res.status(404).json({ message: 'Barang tidak ditemukan' });
        res.status(200).json({ message: 'Barang berhasil diupdate', data: updatedBarang });
    } catch (error) {
        res.status(400).json({ message: 'Gagal mengupdate barang', error: error.message });
    }
});

// 5. DELETE: Menghapus Data Barang (DELETE)
app.delete('/api/barang/:id', async (req, res) => {
    try {
        const deletedBarang = await Barang.findByIdAndDelete(req.params.id);
        if (!deletedBarang) return res.status(404).json({ message: 'Barang tidak ditemukan' });
        res.status(200).json({ message: 'Barang berhasil dihapus' });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menghapus barang', error: error.message });
    }
});

// ==========================================
// Jalankan Server
// ==========================================
app.listen(PORT, () => {
    console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});