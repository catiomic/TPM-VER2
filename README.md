SISTEM INVENTARIS MANAGER - MINI PROJECT 2

Proyek ini mengembangkan tema inventaris dari Mini Project 1 menjadi aplikasi client-server. Frontend berjalan di browser, Express menyediakan REST API, dan MySQL menyimpan data melalui Prisma ORM.

PERSIAPAN DAN CARA MENJALANKAN

1. Pastikan Node.js dan MySQL sudah tersedia.
2. Buat database MySQL bernama inventory_manager. Contoh perintah SQL: CREATE DATABASE inventory_manager;
3. File .env sudah disediakan dengan nilai contoh. Sesuaikan username dan password MySQL Anda di DATABASE_URL.
4. Dari terminal di folder proyek, jalankan npm install.
5. Jalankan npm run db:migrate untuk menerapkan migration awal.
6. Jalankan npm run db:seed untuk membuat 5 kategori dan 21 barang contoh.
7. Jalankan npm run dev.
8. Buka http://localhost:3000 untuk memakai halaman inventaris.

Jika memakai Live Server di port 5500, buka public/index.html lewat Live Server. API tetap harus berjalan di port 3000. CORS mengizinkan localhost:5500 dan 127.0.0.1:5500.

PERINTAH

npm run dev         Menjalankan Express dengan nodemon.
npm start           Menjalankan Express biasa.
npm run db:generate Membuat Prisma Client.
npm run db:migrate  Membuat atau menerapkan migration MySQL.
npm run db:seed     Mengisi data contoh.
npm run db:studio   Membuka Prisma Studio.

PETA MATERI YANG SUDAH DIPELAJARI

1. Architecture Layer

Alur satu request:
Client browser atau Postman
        -> Express app dan middleware
        -> Router memilih endpoint
        -> Validator memeriksa input
        -> Controller menjalankan aturan dan query Prisma
        -> Prisma Client berkomunikasi dengan MySQL
        -> Controller mengirim response JSON

STRUKTUR FILE

prisma/schema.prisma          Model Category, Item, dan relasi satu-ke-banyak.
prisma/migrations             Migration SQL untuk membuat tabel serta foreign key.
prisma/seed.js                Data awal menggunakan Prisma Client.
src/config/app.config.js      Port server dan origin frontend.
src/controllers               Logika endpoint dan operasi Prisma.
src/routes                    Pemetaan URL dengan express.Router.
src/middlewares               Validasi, forwarding error async, dan error handler.
src/utils/prismaClient.js     Prisma Client bersama untuk controller.
src/utils/response.js         Format response sukses dan pembuat HTTP error.
public/index.html             Form inventaris dan tabel barang.
public/js/app.js              Event handler browser dan request fetch ke API.
public/js/render.js           Render DOM dengan createElement dan textContent.
public/css/style.css          Tampilan halaman inventaris.
postman_collection.json       Pengujian endpoint positif dan negatif.
app.js                        Konfigurasi middleware, CORS, route, dan static files.
server.js                     Menyalakan server HTTP dan menutup Prisma dengan rapi.

ENDPOINT API

GET    /api/health
GET    /api/items
GET    /api/items/:id
POST   /api/items
PUT    /api/items/:id
DELETE /api/items/:id
GET    /api/categories
GET    /api/categories/:id
POST   /api/categories
PUT    /api/categories/:id
DELETE /api/categories/:id

STATUS RESPONSE DAN ERROR

200 berarti request berhasil dibaca atau diperbarui.
201 berarti data baru berhasil dibuat.
204 berarti data berhasil dihapus dan response tidak memiliki body.
400 berarti input tidak valid atau relasi tidak bisa dihapus.
404 berarti endpoint atau data dengan ID tersebut tidak ditemukan.
500 berarti terjadi error server yang tidak diperkirakan.

CATATAN KONEKSI

File .env memakai nilai contoh root/password. Ganti dengan kredensial MySQL lokal Anda. File .env sudah tercantum dalam .gitignore; jangan commit password database. Package dependency perlu dipasang dengan npm install sebelum server dijalankan.
