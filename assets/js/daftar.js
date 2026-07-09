document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    form.addEventListener("submit", (event) => {
        event.preventDefault(); // Mencegah form mengirim data ke server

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

        // Simpan data ke localStorage
        let users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

        // Cek apakah username sudah terdaftar
        if (users.some(user => user.username === username)) {
            alert("Username sudah terdaftar! Silakan gunakan username lain.");
            return;
        }

        users.push({ username, password });
        localStorage.setItem("registeredUsers", JSON.stringify(users));

        alert("Registrasi berhasil! Silakan login.");
        form.reset(); // Reset form setelah registrasi berhasil
        window.location.href = "tampilan_login.html"; // Redirect ke halaman login
    });
});
