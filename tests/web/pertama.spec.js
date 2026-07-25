// tests/web/pertama.spec.js
const { test, expect } = require('@playwright/test');

// 1. Kita 'impor' kamus halaman yang tadi kita buat
const LoginPage = require('../../src/pages/LoginPage');

test('Skenario Login Gagal dengan Password Salah', async ({ page }) => {
    
    // 2. Kita aktifkan / inisialisasi class LoginPage
    const loginPage = new LoginPage(page);

    console.log('Membuka halaman web...');
    
    // 3. Kita memanggil fungsi-fungsi dari Page Object!
    // Lihat betapa rapinya kode ini. Tidak ada locator (#id) yang terlihat.
    await loginPage.bukaHalaman();
    
    console.log('Mencoba login dengan data yang salah...');
    await loginPage.login('standard_user', 'passwordYgSalah');

    // 4. Validasi (Assertion)
    const pesanErrorMuncul = await loginPage.dapatkanPesanError();
    console.log('Pesan error tertangkap: ' + pesanErrorMuncul);
    
    // Kita pastikan pesannya mengandung kata "do not match"
    expect(pesanErrorMuncul).toContain('do not match');
});