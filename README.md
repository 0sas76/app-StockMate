# 📦 StockMate

<div align="center">
  <img src="https://img.shields.io/badge/Next.js-16.1.2-black?style=for-the-badge&logo=next.js" alt="Next.js"/>
  <img src="https://img.shields.io/badge/Flutter-3.38.7-blue?style=for-the-badge&logo=flutter" alt="Flutter"/>
  <img src="https://img.shields.io/badge/Firebase-orange?style=for-the-badge&logo=firebase" alt="Firebase"/>
  <img src="https://img.shields.io/badge/TypeScript-blue?style=for-the-badge&logo=typescript" alt="TypeScript"/>
</div>

<br/>

> **StockMate** adalah sistem manajemen inventaris lengkap untuk UMKM (Usaha Mikro, Kecil, dan Menengah) yang terdiri dari Web Dashboard untuk Admin/Owner dan Mobile App untuk Staff/Kasir.

---

## 📋 Daftar Isi

- [Fitur](#-fitur)
- [Tech Stack](#-tech-stack)
- [Struktur Project](#-struktur-project)
- [Cara Menjalankan](#-cara-menjalankan)
  - [Prerequisites](#prerequisites)
  - [Menjalankan Web Dashboard](#1-menjalankan-web-dashboard-nextjs)
  - [Menjalankan Mobile App](#2-menjalankan-mobile-app-flutter)
- [Firebase Configuration](#-firebase-configuration)
- [Screenshots](#-screenshots)
- [Author](#-author)

---

## ✨ Fitur

### 🖥️ Web Dashboard (Admin/Owner)
| Fitur | Deskripsi |
|-------|-----------|
| 📊 Dashboard | Overview penjualan, stok menipis, transaksi terbaru |
| 📦 Manajemen Produk | CRUD produk dengan gambar, harga, stok |
| 🏷️ Kategori | Kelola kategori produk dengan emoji icons |
| 💰 Riwayat Transaksi | Lihat semua transaksi dengan detail |
| 👥 Manajemen Staff | Undang dan kelola staff dengan permissions |
| 📈 Laporan | Analytics penjualan dengan grafik Recharts |
| ⚙️ Pengaturan | Konfigurasi toko, notifikasi, keamanan |
| 🔐 Autentikasi | Login/Register dengan Email & Google |

### 📱 Mobile App (Staff/Kasir)
| Fitur | Deskripsi |
|-------|-----------|
| 📷 Barcode Scanner | Scan produk dengan kamera |
| 🛒 POS (Point of Sale) | Keranjang belanja, metode pembayaran |
| 📦 Cek Stok | Lihat stok dengan filter (Semua, Menipis, Habis) |
| 👤 Profil | Statistik kasir & pengaturan akun |
| 🌙 Dark Mode | Tema gelap yang nyaman di mata |

---

## 🛠️ Tech Stack

### Web Dashboard
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** Shadcn/UI
- **Charts:** Recharts
- **Icons:** Lucide React

### Mobile App
- **Framework:** Flutter 3.38.7
- **Language:** Dart
- **State Management:** Riverpod
- **Barcode Scanner:** mobile_scanner
- **UI:** Material 3 + Google Fonts

### Backend & Infrastructure
- **Database:** Cloud Firestore
- **Authentication:** Firebase Auth
- **Storage:** Firebase Storage
- **Project ID:** `stockmate-dc136`

---

## 📂 Struktur Project

```
StockMate/
├── 📁 web/                          # Next.js Web Dashboard
│   ├── 📁 src/
│   │   ├── 📁 app/
│   │   │   ├── 📁 dashboard/        # Dashboard pages
│   │   │   │   ├── page.tsx         # Overview
│   │   │   │   ├── products/        # Manajemen Produk
│   │   │   │   ├── categories/      # Manajemen Kategori
│   │   │   │   ├── transactions/    # Riwayat Transaksi
│   │   │   │   ├── staff/           # Manajemen Staff
│   │   │   │   ├── reports/         # Laporan
│   │   │   │   └── settings/        # Pengaturan
│   │   │   ├── 📁 login/            # Halaman Login
│   │   │   └── 📁 register/         # Halaman Register
│   │   ├── 📁 components/           # Komponen UI
│   │   ├── 📁 lib/                  # Firebase config
│   │   └── 📁 types/                # TypeScript interfaces
│   ├── .env.local                   # Environment variables
│   └── package.json
│
├── 📁 mobile/                       # Flutter Mobile App
│   ├── 📁 lib/
│   │   ├── main.dart                # Entry point
│   │   ├── firebase_options.dart    # Firebase config
│   │   ├── 📁 core/
│   │   │   ├── 📁 router/           # Navigation
│   │   │   └── 📁 theme/            # App theming
│   │   ├── 📁 data/
│   │   │   └── 📁 models/           # Data models
│   │   └── 📁 presentation/
│   │       └── 📁 screens/
│   │           ├── splash_screen.dart
│   │           ├── 📁 auth/         # Login, Register
│   │           ├── 📁 home/         # Dashboard
│   │           ├── 📁 scan/         # Barcode Scanner
│   │           ├── 📁 pos/          # Point of Sale
│   │           ├── 📁 stock/        # Stock Check
│   │           └── 📁 profile/      # User Profile
│   ├── pubspec.yaml
│   └── 📁 android/app/
│       └── google-services.json     # Firebase Android config
│
├── 📁 docs/
│   └── firestore-schema.md          # Database schema
│
└── README.md
```

---

## 🚀 Cara Menjalankan

### Prerequisites

Pastikan sudah terinstall:
- **Node.js** v18+ → [Download](https://nodejs.org/)
- **Flutter SDK** v3.10+ → [Download](https://docs.flutter.dev/get-started/install)
- **Git** → [Download](https://git-scm.com/)

### 1. Menjalankan Web Dashboard (Next.js)

```bash
# 1. Masuk ke folder web
cd web

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev
```

🌐 **Buka:** http://localhost:3000

#### Halaman yang tersedia:
| Route | Deskripsi |
|-------|-----------|
| `/dashboard` | Dashboard utama |
| `/dashboard/products` | Manajemen produk |
| `/dashboard/categories` | Manajemen kategori |
| `/dashboard/transactions` | Riwayat transaksi |
| `/dashboard/staff` | Manajemen staff |
| `/dashboard/reports` | Laporan & analytics |
| `/dashboard/settings` | Pengaturan toko |
| `/login` | Halaman login |
| `/register` | Halaman registrasi |

---

### 2. Menjalankan Mobile App (Flutter)

```bash
# 1. Masuk ke folder mobile
cd mobile

# 2. Install dependencies
flutter pub get

# 3. Cek device yang tersedia
flutter devices

# 4. Jalankan di Chrome (untuk testing)
flutter run -d chrome

# ATAU jalankan di Android device/emulator
flutter run -d <device_id>
```

📱 **Testing di browser:** Aplikasi akan terbuka di Chrome

#### Layar yang tersedia:
| Screen | Deskripsi |
|--------|-----------|
| Splash | Animated splash screen |
| Login | Login dengan email/Google |
| Register | Registrasi staff baru |
| Home | Dashboard dengan quick actions |
| Scan | Barcode scanner (kamera) |
| POS | Keranjang & pembayaran |
| Stock Check | Cek stok dengan filter |
| Profile | Profil & pengaturan |

---

## 🔥 Firebase Configuration

### Web Dashboard

File konfigurasi: `web/.env.local`

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Mobile App

File konfigurasi: 
- `mobile/lib/firebase_options.dart`
- `mobile/android/app/google-services.json`

### Cara Setup Firebase:
1. Buat project di [Firebase Console](https://console.firebase.google.com)
2. Enable **Authentication** (Email/Password + Google)
3. Buat **Cloud Firestore** database
4. Tambahkan **Web App** dan **Android App**
5. Copy credentials ke file konfigurasi

---

## 📸 Screenshots

### Web Dashboard
| Dashboard | Products | Transactions |
|-----------|----------|--------------|
| Overview dengan stats | Tabel produk dengan CRUD | Riwayat dengan filter |

### Mobile App
| Login | Home | POS |
|-------|------|-----|
| Login form | Quick actions | Keranjang belanja |

---

## 👨‍💻 Author

**Ibnu Topan**

[![GitHub](https://img.shields.io/badge/GitHub-ibnutopan-black?style=flat-square&logo=github)](https://github.com/ibnutopan)

---

## 📄 License

This project is licensed under the MIT License.

---

<div align="center">
  <b>Made with ❤️ for UMKM Indonesia</b>
</div>
