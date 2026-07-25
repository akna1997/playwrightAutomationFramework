// playwright.config.js
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  // Tentukan folder tempat semua test berada
  testDir: './tests',
  
  // Jika test gagal, berapa kali Playwright harus otomatis mencoba ulang?
  // Di industri, kita set 1 untuk CI/CD (agar tidak flaky test), dan 0 untuk di laptop kita (local).
  retries: process.env.CI ? 1 : 0,

  // Ini penting! Format laporan test. HTML sangat disukai manajemen.
  reporter: 'html',

  // Gunakan semua core CPU laptop-mu untuk menjalankan test secara paralel
  workers: process.env.CI ? 2 : undefined,

  use: {
    // Menyimpan jejak layar (trace) JIKA test gagal.
    // Ini senjata rahasia Senior QA saat mencari penyebab bug!
    trace: 'retain-on-failure',
    
    // Base URL bisa diset di sini agar di file test tidak perlu nulis panjang
    // Tapi karena kita pakai Page Object, ini opsional.
    // baseURL: 'https://www.saucedemo.com', 
  },

  // Konfigurasi Project (Kita bisa memisah browser)
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    }
    // Jika mau, kita bisa buka blokir komentar di bawah ini untuk tes di Firefox atau WebKit (Safari)
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
  ],
});