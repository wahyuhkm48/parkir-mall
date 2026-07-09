document.addEventListener("DOMContentLoaded", () => {
    const tbody = document.querySelector("table tbody");

    // Ambil data pengguna dari localStorage
    const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

    if (users.length === 0) {
        // Tampilkan pesan jika tidak ada data pengguna
        const row = document.createElement("tr");
        row.innerHTML = `
            <td colspan="2" style="text-align: center;">Tidak ada akun yang terdaftar</td>
        `;
        tbody.appendChild(row);
    } else {
        // Loop data pengguna dan tambahkan ke tabel
        users.forEach((user, index) => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${user.username}</td>
            `;
            tbody.appendChild(row);
        });
    }

    // Tambahkan event listener untuk tombol kembali ke login
    const backToLoginButton = document.getElementById("backToLogin");
    backToLoginButton.addEventListener("click", () => {
        window.location.href = "tampilan_login.html"; // Redirect ke halaman login
    });
});
