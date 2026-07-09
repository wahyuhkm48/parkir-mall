document.addEventListener("DOMContentLoaded", () => {
    const historyTableBody = document.getElementById("historyTableBody");
    const clearHistoryButton = document.getElementById("clearHistory");
    const resetSortButton = document.getElementById("resetSort");
    const sortPlatNomorSelect = document.getElementById("sortPlatNomor");
    const sortBiayaSelect = document.getElementById("sortBiaya");

    // Ambil riwayat kendaraan dari localStorage
    let history = JSON.parse(localStorage.getItem("vehicleHistory")) || [];
    let originalHistory = [...history];  // Simpan salinan data asli

    // Fungsi untuk menampilkan riwayat kendaraan dalam tabel
    function displayHistory() {
        // Hanya ambil kendaraan yang sudah dibayar (statusPembayaran: "Lunas")
        const paidVehicles = history.filter(vehicle => vehicle.statusPembayaran === "Lunas");

        if (paidVehicles.length === 0) {
            historyTableBody.innerHTML = `
                <tr>
                    <td colspan="6">Tidak ada riwayat kendaraan yang sudah dibayar.</td>
                </tr>
            `;
        } else {
            historyTableBody.innerHTML = paidVehicles
                .map((vehicle, index) => `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${vehicle.platNomor}</td>
                        <td>${vehicle.jenisKendaraan}</td>
                        <td>${new Date(vehicle.timeIn).toLocaleString()}</td>
                        <td>${new Date(vehicle.timeOut).toLocaleString()}</td>
                        <td>Rp ${vehicle.biayaParkir}</td>
                    </tr>
                `)
                .join("");
        }
    }

    // Fungsi untuk menghapus riwayat kendaraan
    clearHistoryButton.addEventListener("click", () => {
        if (confirm("Apakah Anda yakin ingin menghapus semua riwayat kendaraan?")) {
            history = [];
            localStorage.setItem("vehicleHistory", JSON.stringify(history));
            displayHistory();
            alert("Riwayat kendaraan telah dihapus.");
        }
    });

    // Fungsi untuk sortir berdasarkan plat nomor (awal)
    sortPlatNomorSelect.addEventListener("change", () => {
        const sortOrder = sortPlatNomorSelect.value;
        if (sortOrder) {
            history.sort((a, b) => {
                const platA = a.platNomor.slice(0, 2); // Ambil 2 karakter pertama plat nomor
                const platB = b.platNomor.slice(0, 2);
                return sortOrder === "asc" 
                    ? platA.localeCompare(platB)
                    : platB.localeCompare(platA);
            });
        }
        displayHistory();
    });

    // Fungsi untuk sortir berdasarkan biaya parkir
    sortBiayaSelect.addEventListener("change", () => {
        const sortOrder = sortBiayaSelect.value;
        if (sortOrder) {
            history.sort((a, b) => {
                return sortOrder === "asc"
                    ? a.biayaParkir - b.biayaParkir
                    : b.biayaParkir - a.biayaParkir;
            });
        }
        displayHistory();
    });

    // Fungsi untuk mengembalikan data ke urutan awal
    resetSortButton.addEventListener("click", () => {
        history = [...originalHistory];  // Kembalikan data ke urutan semula
        displayHistory();
    });

    // Panggil fungsi untuk menampilkan riwayat kendaraan
    displayHistory();
});
