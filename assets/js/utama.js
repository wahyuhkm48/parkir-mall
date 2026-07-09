document.addEventListener("DOMContentLoaded", () => {
    const usernameElement = document.getElementById("username");
    const logoutBtn = document.getElementById("logoutBtn");

    // Simulasi data pengguna yang login
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    // Tampilkan nama pengguna
    if (loggedInUser && loggedInUser.username) {
        usernameElement.textContent = loggedInUser.username;
    } else {
        usernameElement.textContent = "Pengguna";
    }

    // Tombol logout
    logoutBtn.addEventListener("click", () => {
        // Menghapus data pengguna yang login
        localStorage.removeItem("loggedInUser");

        // Pastikan data pengguna sudah terhapus
        console.log("Data loggedInUser setelah logout:", localStorage.getItem("loggedInUser"));

        // Arahkan pengguna ke halaman login setelah logout
        window.location.href = "tampilan_login.html";
    });

    const addVehicleForm = document.getElementById("addVehicleForm");
    const exitVehicleForm = document.getElementById("exitVehicleForm");
    const paymentForm = document.getElementById("paymentForm");
    const toggleParkedVehicles = document.getElementById("toggleParkedVehicles");
    const viewHistory = document.getElementById("viewHistory");
    const parkedVehiclesList = document.getElementById("parkedVehiclesList");
    const resultSection = document.getElementById("result");
    const paymentSection = document.getElementById("paymentSection");

    // Ambil data kendaraan dan riwayat dari localStorage
    let parkedVehicles = JSON.parse(localStorage.getItem("parkedVehicles")) || [];
    let history = JSON.parse(localStorage.getItem("vehicleHistory")) || [];

    // Fungsi untuk menyimpan data ke localStorage
    function saveData() {
        localStorage.setItem("parkedVehicles", JSON.stringify(parkedVehicles));
        localStorage.setItem("vehicleHistory", JSON.stringify(history));
    }

    // Fungsi untuk validasi format plat nomor
    function isValidPlate(plate) {
        // Format: 1-2 huruf kapital + spasi + 1-4 angka + spasi + 1-3 huruf kapital
        const plateRegex = /^[A-Z]{1,2}\s\d{1,4}\s[A-Z]{1,3}$/;
        return plateRegex.test(plate);
    }

    // Fungsi untuk menambahkan kendaraan
    addVehicleForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const platNomor = document.getElementById("platNomor").value.trim();
        const jenisKendaraan = document.getElementById("jenisKendaraan").value;
        const timeIn = new Date();

        // Validasi format plat nomor
        if (!isValidPlate(platNomor)) {
            alert("Format plat nomor tidak valid. Contoh: AB 1234 CD");
            return;
        }

        if (parkedVehicles.some(vehicle => vehicle.platNomor === platNomor && vehicle.jenisKendaraan === jenisKendaraan)) {
            alert("Kendaraan dengan plat nomor dan jenis yang sama sudah diparkir.");
            return;
        }

        parkedVehicles.push({ platNomor, jenisKendaraan, timeIn });
        saveData();
        addVehicleForm.reset();
        alert(`Kendaraan ${platNomor} (${jenisKendaraan}) berhasil ditambahkan.`);
    });

    // Fungsi untuk menghitung biaya parkir
    function calculateParkingFee(timeIn, timeOut, jenisKendaraan) {
        const parkedDuration = Math.ceil((timeOut - timeIn) / (1000 * 60 * 60)); // Durasi dalam jam
        let tarif = 0;

        jenisKendaraan = jenisKendaraan.trim().toLowerCase();  // Normalisasi input kendaraan

        if (jenisKendaraan === "motor") {
            if (parkedDuration <= 4) {
                tarif = 5000;
            } else if (parkedDuration <= 8) {
                tarif = 10000;
            } else if (parkedDuration <= 12) {
                tarif = 15000;
            } else {
                tarif = 50000; // Denda untuk lebih dari 12 jam
            }
        } else if (jenisKendaraan === "mobil") {
            if (parkedDuration <= 4) {
                tarif = 10000;
            } else if (parkedDuration <= 8) {
                tarif = 20000;
            } else if (parkedDuration <= 12) {
                tarif = 30000;
            } else {
                tarif = 150000; // Denda untuk lebih dari 12 jam
            }
        } else {
            console.error("Jenis kendaraan tidak valid:", jenisKendaraan);
        }

        return tarif;
    }

    // Fungsi untuk mengeluarkan kendaraan dan menghitung biaya parkir
    exitVehicleForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const platNomorKeluar = document.getElementById("platNomorKeluar").value.trim();
        const jenisKendaraanKeluar = document.getElementById("jenisKendaraanKeluar").value;
        const vehicleIndex = parkedVehicles.findIndex(vehicle => vehicle.platNomor === platNomorKeluar && vehicle.jenisKendaraan === jenisKendaraanKeluar);

        if (vehicleIndex === -1) {
            alert("Kendaraan dengan plat nomor dan jenis tidak ditemukan.");
            return;
        }

        const vehicle = parkedVehicles[vehicleIndex];
        const timeOut = new Date();
        const biayaParkir = calculateParkingFee(new Date(vehicle.timeIn), timeOut, jenisKendaraanKeluar);

        // Tampilkan biaya parkir dan lanjut ke pembayaran
        resultSection.innerHTML = `<p>Kendaraan ${platNomorKeluar} (${jenisKendaraanKeluar}) keluar. Biaya parkir: Rp ${biayaParkir}</p>`;
        paymentSection.classList.remove("hidden");
        paymentForm.reset();
        
        // Setelah pembayaran berhasil
        paymentForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const uangDiterima = parseInt(document.getElementById("uangDiterima").value, 10);

            if (isNaN(uangDiterima) || uangDiterima < biayaParkir) {
                alert("Uang yang diterima kurang.");
                return;
            }

            const kembalian = uangDiterima - biayaParkir;
            alert(`Pembayaran berhasil! ${kembalian > 0 ? `Kembalian: Rp ${kembalian}` : "Tidak ada kembalian."}`);

            // Tambahkan kendaraan ke riwayat setelah pembayaran berhasil
            history.push({
                platNomor: vehicle.platNomor,
                jenisKendaraan: vehicle.jenisKendaraan,
                timeIn: vehicle.timeIn,
                timeOut,
                biayaParkir,
                statusPembayaran: "Lunas"
            });

            // Hapus kendaraan dari parkir
            parkedVehicles.splice(vehicleIndex, 1);
            saveData();

            // Sembunyikan form pembayaran setelah pembayaran berhasil
            paymentSection.classList.add("hidden");
            resultSection.innerHTML = "";
        });
    });

    // Tampilkan kendaraan yang diparkir dan arahkan ke tampilan_sedang_terparkir.html
    toggleParkedVehicles.addEventListener("click", () => {
        window.location.href = "tampilan_sedang_terparkir.html";
    });

    // Tampilkan riwayat kendaraan
    viewHistory.addEventListener("click", () => {
        saveData();
        window.location.href = "tampilan_riwayat.html";
    });

    // Logout Functionality
    logoutBtn.addEventListener("click", () => {
        // Menghapus data login dari localStorage
        localStorage.removeItem("loggedInUser");
        
        // Menampilkan pesan di console untuk debugging
        console.log("Data loggedInUser setelah logout:", localStorage.getItem("loggedInUser"));
        
        // Arahkan pengguna ke halaman login setelah logout
        window.location.href = "tampilan_login.html";  // Gantilah dengan URL halaman login yang sesuai
    });
});
