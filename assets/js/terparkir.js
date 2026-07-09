document.addEventListener("DOMContentLoaded", () => {
    const parkedVehiclesList = document.getElementById("parkedVehiclesList");
    const searchForm = document.getElementById("searchForm");
    const searchInput = document.getElementById("searchInput");
    const backToAllButtonInSearch = document.getElementById("backToAllButtonInSearch");
    const navigationButtons = document.getElementById("navigationButtons");

    // Ambil data kendaraan yang terparkir dari localStorage
    const parkedVehicles = JSON.parse(localStorage.getItem("parkedVehicles")) || [];

    // Fungsi untuk menampilkan kendaraan yang terparkir
    function displayParkedVehicles(vehicles) {
        if (vehicles.length > 0) {
            parkedVehiclesList.innerHTML = `
                <ul>
                    ${vehicles.map(vehicle => `
                        <li>${vehicle.platNomor} (${vehicle.jenisKendaraan}) - Waktu Masuk: ${new Date(vehicle.timeIn).toLocaleString()}</li>
                    `).join('')}
                </ul>
            `;
        } else {
            parkedVehiclesList.innerHTML = `<p>Tidak ada kendaraan yang terparkir saat ini.</p>`;
        }
    }

    // Tampilkan semua kendaraan saat halaman dimuat
    displayParkedVehicles(parkedVehicles);

    // Fungsi untuk mencari kendaraan berdasarkan plat nomor
    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const searchQuery = searchInput.value.trim().toUpperCase();
        if (!searchQuery) {
            alert("Masukkan plat nomor untuk pencarian.");
            return;
        }

        // Filter kendaraan berdasarkan plat nomor
        const filteredVehicles = parkedVehicles.filter(vehicle =>
            vehicle.platNomor.toUpperCase().includes(searchQuery)
        );

        // Tampilkan hasil pencarian
        if (filteredVehicles.length > 0) {
            displayParkedVehicles(filteredVehicles);
        } else {
            parkedVehiclesList.innerHTML = `<p>Tidak ada kendaraan yang sesuai dengan pencarian "${searchQuery}".</p>`;
        }

        // Tampilkan tombol navigasi
        navigationButtons.classList.remove("hidden");
    });

    // Fungsi untuk kembali ke daftar kendaraan awal
    backToAllButtonInSearch.addEventListener("click", () => {
        displayParkedVehicles(parkedVehicles);
        searchInput.value = ""; // Kosongkan input pencarian
        navigationButtons.classList.add("hidden"); // Sembunyikan tombol navigasi
    });
});
