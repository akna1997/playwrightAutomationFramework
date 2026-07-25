// src/api/UserApi.js

class PostApi {
    // Kali ini kita menerima 'request', bukan 'page'
    constructor(request) {
        this.request = request;
        this.baseUrl = 'https://jsonplaceholder.typicode.com';
    }

    // Fungsi untuk mengambil data pengguna (GET)
    async getPostData() {
        const response = await this.request.get(`${this.baseUrl}/posts`);
        return response;
    }

    // Fungsi untuk membuat pengguna baru (POST)
    async createNewPost(title, body, userId) {
        const response = await this.request.post(`${this.baseUrl}/posts`, {
            data: {
                title: title,
                body: body,
                userId: userId
            }
        });
        return response;
    }
}

module.exports = PostApi;