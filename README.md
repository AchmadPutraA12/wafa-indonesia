# Wafa Indonesia - Admin Lead Management System

Sistem manajemen lead pendaftaran lembaga untuk Wafa Indonesia, dibangun dengan arsitektur modern yang mengedepankan performa, keamanan, dan responsivitas.

## 🚀 Fitur Utama
- **Landing Page Interaktif**: Formulir pendaftaran lead yang cepat dan responsif.
- **Admin Dashboard**: Statistik real-time mengenai total lead dan aktivitas log.
- **Lead Management (CRUD)**: Kelola data pendaftaran dengan fitur edit dan hapus (Alert modern).
- **Activity Logging**: Pencatatan otomatis setiap aksi admin (Tambah, Edit, Hapus) beserta IP Address.
- **Mobile Responsive**: Optimasi penuh untuk perangkat mobile di seluruh halaman.
- **Feedback Real-time**: Notifikasi toast untuk setiap aksi sukses atau error.

## 🛠️ Tech Stack
- **Backend**: Laravel 12
- **Frontend**: React 19, Inertia.js (Version 2)
- **Styling**: Tailwind CSS v4
- **UI Components**: Shadcn UI (Radix UI)
- **Icons**: Lucide React
- **Notifications**: React Toastify

## 🔒 Security Checklist
Berikut adalah fitur keamanan yang telah diimplementasikan dalam sistem ini:
- [x] **Authentication**: Sistem login aman menggunakan Laravel Fortify dengan enkripsi password Bcrypt.
- [x] **CSRF Protection**: Perlindungan terhadap serangan Cross-Site Request Forgery di seluruh aplikasi.
- [x] **SQL Injection Prevention**: Penggunaan Eloquent ORM yang mengimplementasikan PDO parameter binding secara default.
- [x] **Strict Input Validation**: Validasi data yang ketat pada sisi server untuk mencegah data korup atau berbahaya.
- [x] **Activity Auditing**: Setiap perubahan data penting dicatat dalam `activity_logs` beserta user ID dan IP Address.
- [x] **Soft Deletes**: Implementasi penghapusan aman pada data Leads untuk mencegah kehilangan data permanen secara tidak sengaja.
- [x] **Middleware Protection**: Pembatasan akses halaman admin hanya untuk user yang telah terautentikasi dan terverifikasi.

## 📸 Screenshots

### 💻 Web View
| Landing Page | Admin Dashboard | Lead Management |
| :---: | :---: | :---: |
| ![Landing Page](/dokumentasi/landing-page-web.png) | ![Dashboard](/dokumentasi/dashboard-web.png) | ![Leads](/dokumentasi/lead-pendafataran-web.png) |

### 📱 Mobile View
| Landing Page | Admin Dashboard | Aktivitas Log |
| :---: | :---: | :---: |
| ![Landing Page](/dokumentasi/landing-page-mobile.png) | ![Admin Dashboard](/dokumentasi/dashboard-mobile.png) | ![Aktivitas Log](/dokumentasi/aktivitas-log-mobile.png) |

## ⚙️ Cara Instalasi
1. Clone repositori ini.
2. Jalankan `composer install` untuk dependensi PHP.
3. Jalankan `npm install` untuk dependensi Javascript.
4. Duplikat `.env.example` menjadi `.env` dan sesuaikan konfigurasi database.
5. Jalankan `php artisan key:generate`.
6. Jalankan migrasi dan seeder: `php artisan migrate --seed`.
7. Jalankan server:
   - `php artisan serve`
   - `npm run dev`

---
*Created by Achmad Putra Arifky*
