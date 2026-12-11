
const CONTRACT_ADDRESS = "0x5B18f0eee54Cd1c7FfF5688b7877611D65E9D844";

const ABI = [
    "function getTotalCertificates() view returns (uint256)",
    "function verifyCertificate(uint256 _id) view returns (tuple(uint256 id, string studentName, string studentNIM, string studyProgram, string faculty, string activityName, string issueDate, string ipfsCID, address issuer, bool exists))",
    "function issueCertificate(string _studentName, string _studentNIM, string _studyProgram, string _faculty, string _activityName, string _issueDate, string _ipfsCID)"
];

let provider;
let signer;
let contract;

// Menghubungkan MetaMask
document.getElementById("connectWallet").addEventListener("click", async () => {
    try {
        if (!window.ethereum) {
            alert("MetaMask belum terpasang!");
            return;
        }

        provider = new ethers.BrowserProvider(window.ethereum);

        await provider.send("eth_requestAccounts", []);

        const network = await provider.getNetwork();

        if (network.chainId !== 11155111n) {
            alert("Pindahkan MetaMask ke jaringan Sepolia!");
            return;
        }

        signer = await provider.getSigner();

        contract = new ethers.Contract(
            CONTRACT_ADDRESS,
            ABI,
            signer
        );

        const address = await signer.getAddress();

        document.getElementById("connectWallet").textContent =
            address.slice(0, 6) + "..." + address.slice(-4);

        await updateTotalCertificates();

        alert("Wallet CampusCert berhasil terhubung!");

    } catch (error) {
        console.error(error);
        alert("Gagal menghubungkan wallet: " + error.message);
    }
});

// Mengambil jumlah sertifikat
async function updateTotalCertificates() {
    try {
        const total = await contract.getTotalCertificates();

        document.getElementById("totalCertificates").textContent =
            total.toString();

    } catch (error) {
        console.error("Gagal mengambil jumlah sertifikat:", error);
    }
}

// Verifikasi sertifikat
document.getElementById("verifyButton").addEventListener("click", async () => {
    const resultBox = document.getElementById("verifyResult");

    try {
        if (!contract) {
            alert("Hubungkan MetaMask terlebih dahulu!");
            return;
        }

        const id = document.getElementById("verifyId").value;

        if (!id || Number(id) < 1) {
            alert("Masukkan ID sertifikat yang valid!");
            return;
        }

        resultBox.textContent = "Sedang memeriksa blockchain...";

        const certificate = await contract.verifyCertificate(id);

        resultBox.innerHTML = `
            <h3>Sertifikat Ditemukan</h3>
            <p><strong>ID Sertifikat:</strong> ${certificate.id.toString()}</p>
            <p><strong>Nama Mahasiswa:</strong> ${certificate.studentName}</p>
            <p><strong>NIM:</strong> ${certificate.studentNIM}</p>
            <p><strong>Program Studi:</strong> ${certificate.studyProgram}</p>
            <p><strong>Fakultas:</strong> ${certificate.faculty}</p>
            <p><strong>Kegiatan:</strong> ${certificate.activityName}</p>
            <p><strong>Tanggal:</strong> ${certificate.issueDate}</p>
            <p><strong>IPFS CID:</strong> ${certificate.ipfsCID}</p>
            <p><strong>Penerbit:</strong> ${certificate.issuer}</p>
        `;

    } catch (error) {
        console.error(error);

        resultBox.textContent =
            "Sertifikat tidak ditemukan atau terjadi kesalahan.";
    }
});

// Form penerbitan akan diaktifkan setelah integrasi IPFS
document.getElementById("certificateForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!contract) {
        alert("Hubungkan MetaMask terlebih dahulu!");
        return;
    }

    const studentName = document.getElementById("recipientName").value;
    const studentNIM = document.getElementById("studentNIM").value;
    const studyProgram = document.getElementById("studyProgram").value;
    const faculty = document.getElementById("faculty").value;
    const activityName = document.getElementById("courseName").value;
    const issueDate = document.getElementById("issueDate").value;
    const file = document.getElementById("certificateFile").files[0];

    if (!file) {
        alert("Pilih file sertifikat PDF terlebih dahulu!");
        return;
    }

    const status = document.getElementById("issueStatus");

    try {
        status.textContent = "Mengunggah PDF ke IPFS...";

        const formData = new FormData();
        formData.append("certificate", file);

        const uploadResponse = await fetch("http://localhost:3000/api/upload", {
            method: "POST",
            body: formData
        });

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok || !uploadResult.success) {
            throw new Error(uploadResult.message || "Upload IPFS gagal.");
        }

        const cid = uploadResult.cid;

        status.textContent = "PDF berhasil diunggah. Menunggu konfirmasi MetaMask...";

        const transaction = await contract.issueCertificate(
            studentName,
            studentNIM,
            studyProgram,
            faculty,
            activityName,
            issueDate,
            cid
        );

        status.textContent = "Transaksi sedang diproses...";

        await transaction.wait();

        const total = await contract.getTotalCertificates();
        status.textContent = `Sertifikat berhasil diterbitkan! ID: ${total}`;

        await updateTotalCertificates();

        document.getElementById("certificateForm").reset();

    } catch (error) {
        console.error(error);
        status.textContent = "Gagal: " + (error.reason || error.message);
    }

});
