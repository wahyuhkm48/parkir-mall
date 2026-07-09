document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    form.addEventListener("submit", (event) => {
        event.preventDefault(); // Mencegah form dari pengiriman default

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();

        // Validasi username kapital
        if (username === "" || username !== username.toUpperCase()) {
            alert("Username harus diisi dengan huruf kapital!");
            return;
        }

        // Validasi password sesuai format DDMMYYYY
        const passwordPattern = /^\d{8}$/;
        if (!passwordPattern.test(password)) {
            alert("Password harus berupa tanggal lahir dengan format DDMMYYYY!");
            return;
        }

        // Ambil data pengguna dari localStorage
        const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

        // Cek apakah username dan password cocok
        const user = users.find(user => user.username === username && user.password === password);

        if (user) {
            // Simpan data pengguna yang login ke localStorage
            localStorage.setItem("loggedInUser", JSON.stringify(user));

            alert("Login berhasil! Anda akan diarahkan ke halaman utama.");
            window.location.href = "tampilan_utama.html"; // Arahkan ke halaman utama
        } else {
            alert("Username atau password salah. Silakan coba lagi.");
        }
    });
});
