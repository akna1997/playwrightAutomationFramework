// src/pages/LoginPage.js

// Kita menggunakan konsep 'Class' di JavaScript untuk membungkus halaman ini
class LoginPage {
    
    // Constructor ini berjalan pertama kali saat halaman ini dipanggil
    constructor(page) {
        this.page = page; // Menyimpan instance browser saat ini
        
        // DI SINI KITA MENYIMPAN SEMUA LOCATOR (KAMUS)
        // Jika UI web berubah, cukup ubah teks di dalam tanda kutip ini!
        this.url = 'https://www.saucedemo.com/'; // Web e-commerce dummy standar QA
        this.usernameInput = '#user-name';
        this.passwordInput = '#password';
        this.loginButton = '#login-button';
        this.errorMessage = '[data-test="error"]';
    }

    // --- ACTION METHODS ---
    // Di bawah ini adalah fungsi-fungsi yang bisa dilakukan di halaman ini

    async bukaHalaman() {
        await this.page.goto(this.url);
    }

    // Fungsi ini menerima parameter username dan password
    async login(username, password) {
        // Menggunakan await karena kita menyuruh JS sabar saat mengetik
        await this.page.fill(this.usernameInput, username);
        await this.page.fill(this.passwordInput, password);
        await this.page.click(this.loginButton);
    }
    
    // Fungsi bantuan untuk mengambil teks pesan error
    async dapatkanPesanError() {
        return await this.page.textContent(this.errorMessage);
    }
}

// Mengekspor class ini agar bisa dipakai oleh file test (.spec.js)
module.exports = LoginPage;