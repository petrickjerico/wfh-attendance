# Work-from-home Attendance

## Cara menjalankan aplikasi

### Backend

Prasyarat:

- Node.js dan npm
- Docker atau MySQL 8.0

1. Jalankan database MySQL dan buat schema baru bernama `db_wfh_attendance`.

1. Masuk ke direktori backend dan instal dependensi:

```bash
cd backend
npm install
```

2. Buat file `.env` berdasarkan `env.example` lalu isi koneksi MySQL:

```bash
cp env.example .env
```

```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=<your-mysql-username>
DB_PASSWORD=<your-mysql-password>
DB_DATABASE=db_wfh_attendance
PORT=3000
```

4. Jalankan backend dalam mode development:

```bash
npm run start:dev
```

Backend tersedia di `http://localhost:3000`. API memakai prefix `/api` dan migrasi dijalankan secara otomatis ketika TypeORM terhubung.

### Frontend

1. Masuk ke direktori frontend dan instal dependensi:

```bash
cd frontend
npm install
```

2. Jalankan aplikasi Vite:

```bash
npm run dev
```

3. Login sebagai salah satu:

- John Doe, employee (u: johndoe / e: john.doe@example.com, p: password123)
- Jane Smith (u: janesmith / e: jane.smith@example.com, p: password123)
- Alice Johnson (u: johndoe / e: alice.johnson@example.com, p: password123)

Frontend tersedia di `http://localhost:5173`. Konfigurasi Vite mem-proxy request `/api` ke backend di `http://localhost:3000`.

## Design aplikasi

### Struktur database

Backend memakai MySQL 8.0 dengan TypeORM. Tabel utama yang digunakan adalah:

**users**

- `id`: primary key, integer, auto increment
- `name`: nama pengguna
- `username`: nama login unik
- `email`: email unik
- `password`: password pengguna
- `role`: enum `employee` atau `hrd`
- `picture_file`: nama file foto profil
- `created_at` dan `updated_at`: pencatatan waktu

**attendances**

- `id`: primary key, integer, auto increment
- `user_id`: foreign key ke `users.id`
- `date`: tanggal dan waktu presensi
- `file_name`: nama file bukti foto
- `created_at` dan `updated_at`: pencatatan waktu

Satu user dapat memiliki banyak record attendance (`user` HasMany `attendance`), sedangkan setiap record attendance terhubung ke satu user (`attendance` BelongsTo `user`).

### Koneksi database

Backend menggunakan `TypeOrmModule.forRootAsync` dengan konfigurasi dari environment variable `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, dan `DB_DATABASE`. Zona waktu aplikasi diatur ke `+07:00`, migrasi aktif otomatis lewat `migrationsRun: true`, dan sinkronisasi schema TypeORM dinonaktifkan (`synchronize: false`).

Database dapat dijalankan melalui `backend/docker-compose.yml`. Container MySQL bernama `wfh-attendance-db`, memetakan port `3306`, dan menyimpan data pada volume Docker `db_data`.

### Microservices

Aplikasi menggunakan arsitektur modular berbasis NestJS, dengan microservice di dalam modul berikut:

- `auth`: login dan pencocokan username/email beserta password
- `users`: pengelolaan dan pencarian data pengguna
- `attendances`: pencatatan dan pengambilan riwayat presensi

Setiap module memiliki controller, service, entity, DTO, dan konfigurasi upload sendiri. Frontend adalah React SPA yang berkomunikasi langsung dengan API NestJS.

### CRUD API

Prefix API adalah `/api`.

**Authentication**

- `POST /api/auth/login`: login menggunakan username atau email beserta password

**Users**

- `GET /api/users`: mendapatkan semua user
- `GET /api/users/:username`: mendapatkan user berdasarkan username
- `POST /api/users`: membuat user baru; menerima `multipart/form-data` dengan field `user` (JSON) dan file gambar opsional `file`

**Attendances**

- `GET /api/attendances`: mendapatkan seluruh data attendance untuk role HRD
- `GET /api/attendances/:username`: mendapatkan riwayat attendance milik satu employee
- `POST /api/attendances`: membuat record attendance; menerima `multipart/form-data` dengan field `username` dan file gambar `file`

File upload dibatasi pada MIME type JPEG atau PNG. Nama file disimpan sebagai UUID beserta ekstensi. Data di `storage/user` dan `storage/attendance` disajikan melalui `/storage/user/*` dan `/storage/attendance/*`.

## Daftar fitur

### Pages untuk employee dan HRD

- Login dengan username atau email dan password
- Sidebar dan halaman dashboard
- Halaman attendance:
  - employee melihat attendance miliknya
  - HRD melihat seluruh attendance
  - employee dapat mengambil foto melalui webcam dan mengirimnya sebagai bukti presensi
  - bukti foto dapat dilihat dalam dialog
- Halaman employee khusus HRD untuk melihat dan menambah employee beserta role dan foto profil
- Halaman profile yang menampilkan nama, email, role, foto profil, dan tombol logout
- Proteksi route berbasis autentikasi serta role HRD untuk halaman employee

### Pemanggilan API dan static serve

Frontend memakai `fetch` untuk memanggil endpoint backend. Saat development, request `/api` diproxy oleh Vite ke backend, sehingga frontend tidak perlu hard-code origin API pada sebagian besar pemanggilan.

Backend memakai global prefix `/api` dan mengizinkan CORS dari `http://localhost:5173`. File yang tersimpan melalui Multer tersedia sebagai static file oleh `ServeStaticModule` pada prefix `/storage`.

Sesi frontend disimpan di `localStorage` dengan key `wfh_attendance_auth_user`. Data tersebut dipakai untuk memulihkan tampilan user dan role saat aplikasi dimuat ulang.

### Shared custom component

Frontend menggunakan React, TypeScript, React Router, dan Material UI. Komponen yang dipakai lintas halaman antara lain:

- `Layout` untuk sidebar, top bar, breadcrumb, dan area konten
- `SideMenu` untuk navigasi berdasarkan role
- `TopBar` dan `Clock` untuk breadcrumb serta jam berjalan
- `AuthContext` untuk state autentikasi dan penyimpanan local auth
- `ProtectedRoute` untuk proteksi route berdasarkan login dan role
- `Can` untuk menampilkan UI berdasarkan role
- Dialog tambah attendance dan tambah employee

## Asumsi

- Backend belum menggunakan JWT atau server session; autentikasi saat ini dilakukan dari username/email dan password saat login, kemudian state user disimpan di frontend.
- Password baru menggunakan default `password123` sesuai entity dan migration, karena endpoint tambah employee belum menerima password kustom.
- Employee mengakses attendance miliknya berdasarkan username, sedangkan HRD mengakses seluruh record.
- Nama dan isi tabel migration merupakan sumber skema awal; migration akan mencoba membuat ulang tabel `users` dan `attendances` saat dijalankan.
- Backend dan frontend dijalankan pada origin/port development standar: backend `3000` dan frontend `5173`.
- Dashboard saat ini masih berupa halaman placeholder.

## Hal yang dapat diimprove

- Menambahkan autentikasi berbasis JWT atau session yang aman beserta middleware otorisasi pada setiap endpoint.
- Menambahkan hashing password dan mekanisme reset atau perubahan password.
- Memindahkan file upload ke object storage dan membatasi ukuran serta nama file.
- Menyempurnakan validasi DTO dan response error, termasuk menangani credential salah secara konsisten di frontend.
- Menambahkan UPDATE dan DELETE untuk user serta attendance, termasuk konfirmasi dan pembatasan role.
- Menambahkan validasi DTO dan constraint database secara konsisten untuk field user dan attendance.
- Menambahkan relasi TypeORM `ManyToOne`/`OneToMany` serta indeks pada foreign key dan kolom pencarian.
- Mengimplementasikan isi dashboard, tabel data yang dapat disortir/dicari, dan status presensi harian.
- Menambahkan test backend yang lebih lengkap serta test frontend dan end-to-end.
- Menambahkan konfigurasi environment untuk URL API, origin CORS, dan lokasi upload agar deployment tidak bergantung pada localhost.
