# CampusCert – Sistem Verifikasi Sertifikat Kegiatan Kampus Berbasis Blockchain

CampusCert adalah aplikasi terdesentralisasi (DApp) untuk menerbitkan, menyimpan, dan memverifikasi sertifikat kegiatan kampus menggunakan teknologi blockchain Ethereum.

Aplikasi ini memanfaatkan Smart Contract untuk menyimpan data sertifikat dan IPFS untuk menyimpan dokumen PDF secara terdesentralisasi.

## Fitur Utama

- Menghubungkan dompet digital menggunakan MetaMask.
- Menerbitkan sertifikat kegiatan kampus.
- Mengunggah dokumen sertifikat PDF ke IPFS melalui Pinata.
- Menyimpan CID dokumen pada Smart Contract.
- Memverifikasi sertifikat berdasarkan ID.
- Membatasi penerbitan sertifikat hanya untuk admin kampus.
- Memungkinkan verifikasi sertifikat secara publik.

## Teknologi yang Digunakan

- Solidity – Smart Contract.
- Ethereum Sepolia – Jaringan blockchain pengujian.
- Remix IDE – Pengembangan dan deployment Smart Contract.
- HTML, CSS, JavaScript – Frontend.
- Ethers.js – Integrasi frontend dengan blockchain.
- MetaMask – Dompet digital.
- Node.js dan Express.js – Backend.
- Pinata dan IPFS – Penyimpanan dokumen terdesentralisasi.

## Struktur Proyek

```text
CampusCert/
├── backend/
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── contracts/
│   └── CertificateChain.sol
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── app.js
└── .gitignore
```

## Cara Menjalankan Backend

1. Masuk ke folder backend.
2. Instal dependencies:

```bash
npm install
```

3. Buat file `.env` di dalam folder backend:

```env
PINATA_JWT=MASUKKAN_PINATA_JWT_KAMU
```

4. Jalankan backend:

```bash
node server.js
```

Backend berjalan pada:

```text
http://localhost:3000
```

## Cara Menjalankan Frontend

1. Buka folder frontend.
2. Jalankan `index.html` menggunakan ekstensi Live Server.
3. Pastikan MetaMask sudah terpasang.
4. Hubungkan MetaMask ke jaringan Ethereum Sepolia.
5. Hubungkan wallet melalui tombol Connect Wallet.

## Smart Contract

Smart Contract CampusCert dikembangkan menggunakan Solidity dan dideploy pada jaringan Ethereum Sepolia.

Fungsi utama Smart Contract meliputi:
- `issueCertificate()` – Menerbitkan sertifikat.
- `verifyCertificate()` – Memverifikasi sertifikat.
- `getTotalCertificates()` – Mengambil jumlah sertifikat.

## Penyimpanan Dokumen

Dokumen sertifikat PDF diunggah ke IPFS menggunakan layanan Pinata. CID yang diperoleh kemudian disimpan pada Smart Contract sehingga dokumen dapat diakses kembali.

## Status Proyek

Proyek ini dikembangkan untuk memenuhi tugas akhir mata kuliah Pengembangan Aplikasi Terdesentralisasi (DApp).

Jaringan yang digunakan adalah Ethereum Sepolia (testnet), sehingga proyek ini masih berada pada tahap pengembangan dan pengujian.
