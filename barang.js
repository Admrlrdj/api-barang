const mongoose = require('mongoose');

// Membuat Schema Barang
const barangSchema = new mongoose.Schema({
    nama_barang: {
        type: String,
        required: true
    },
    kategori: {
        type: String,
        required: true
    },
    stok: {
        type: Number,
        required: true,
        default: 0
    },
    harga: {
        type: Number,
        required: true
    }
}, { timestamps: true }); // timestamps otomatis membuat field createdAt & updatedAt

module.exports = mongoose.model('Barang', barangSchema);