// tests/api/user.spec.js
const { test, expect } = require('@playwright/test');
const UserApi = require('../../src/api/UserApi');

// PERHATIKAN: Kita memanggil { request }, bukan { page }
test('Skenario Get Daftar User Sukses', async ({ request }) => {
    
    const userApi = new UserApi(request);
    
    console.log('Menembak API Get Users...');
    const response = await userApi.getPostData();

    // 1. Validasi Status Code (Wajib 200 OK)
    expect(response.status()).toBe(200);

    // 2. Membongkar isi data (Body JSON)
    const responseBody = await response.json();
    
    // 3. Validasi Isi Data (Assertion)
    expect(responseBody.length).toBeGreaterThan(0);
    
    console.log('Data user pertama:', responseBody[0].title);
});