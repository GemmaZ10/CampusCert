
require("dotenv").config();

const express = require("express");
const multer = require("multer");
const cors = require("cors");
const axios = require("axios");
const FormData = require("form-data");

const app = express();
const PORT = 3000;

// Pengaturan CORS
app.use(cors({
    origin: "http://localhost:5500"
}));

app.use(express.json());

// Pengaturan upload PDF
const storage = multer.memoryStorage();

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (
            file.mimetype === "application/pdf" &&
            file.originalname.toLowerCase().endsWith(".pdf")
        ) {
            cb(null, true);
        } else {
            cb(new Error("Hanya file PDF yang diperbolehkan!"));
        }
    }
});

// Halaman pengecekan server
app.get("/", (req, res) => {
    res.send("CampusCert Backend Berhasil Berjalan!");
});

// Endpoint upload PDF ke IPFS
app.post("/api/upload", upload.single("certificate"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "File sertifikat belum dipilih."
            });
        }

        if (!process.env.PINATA_JWT) {
            return res.status(500).json({
                success: false,
                message: "PINATA_JWT belum dikonfigurasi."
            });
        }

        const formData = new FormData();

        formData.append(
            "file",
            req.file.buffer,
            {
                filename: req.file.originalname,
                contentType: "application/pdf"
            }
        );

        const response = await axios.post(
            "https://api.pinata.cloud/pinning/pinFileToIPFS",
            formData,
            {
                maxBodyLength: Infinity,
                headers: {
                    ...formData.getHeaders(),
                    Authorization: `Bearer ${process.env.PINATA_JWT}`
                }
            }
        );

        res.json({
            success: true,
            message: "Sertifikat berhasil diunggah ke IPFS!",
            cid: response.data.IpfsHash,
            fileName: req.file.originalname
        });

    } catch (error) {
        console.error("Upload error:", error.response?.data || error.message);

        res.status(500).json({
            success: false,
            message: "Gagal mengunggah sertifikat ke IPFS."
        });
    }
});

// Penanganan error upload
app.use((err, req, res, next) => {
    res.status(400).json({
        success: false,
        message: err.message
    });
});

// Menjalankan server
app.listen(PORT, () => {
    console.log(`CampusCert Backend berjalan di http://localhost:${PORT}`);
});
