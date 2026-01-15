# StockMate Mobile - Aplikasi Kasir & Inventaris UMKM

Aplikasi mobile StockMate yang terintegrasi dengan Firebase Firestore.

## 🎯 Fitur Utama

### ✅ Autentikasi
- Login dengan Firebase Authentication
- Auto-login jika sudah pernah masuk
- Logout dengan konfirmasi

### ✅ Dashboard
- **Statistik Real-time**:
  - Pendapatan hari ini
  - Total pendapatan keseluruhan
  - Jumlah produk
  - Alert stok rendah & habis
- **Transaksi Terbaru**: 5 transaksi terakhir
- **Quick Actions**: Akses cepat ke POS dan Riwayat

### ✅ Point of Sale (POS)
- Pilih produk dari grid
- Tambah ke keranjang (auto-update quantity)
- Pilih metode pembayaran (Tunai/Kartu/QRIS)
- Hitung otomatis kembalian (untuk tunai)
- Stok otomatis berkurang setelah transaksi
- Validasi stok sebelum checkout

### ✅ Stok Produk
- Lihat semua produk dengan real-time data
- Status stok (Tersedia/Rendah/Habis)
- Search produk berdasarkan nama, SKU, atau kategori
- Info lengkap: Kategori, Harga, Stok, Minimum stok

### ✅ Riwayat Transaksi
- List semua transaksi real-time dari Firebase
- Search berdasarkan nomor, customer, atau kasir
- Filter dan sorting
- Detail lengkap setiap transaksi:
  - Items yang dibeli
  - Subtotal, pajak, total
  - Metode pembayaran
  - Status transaksi
  - Kembalian (jika tunai)

### ✅ Profil
- Informasi akun
- Pengaturan aplikasi
- Logout

## 🎨 Desain

- **Theme**: Dark mode dengan aksen emas (#D4AF37)
- **Font**: Inter (body text) & Poppins (headings)
- **Animasi**: Smooth transitions dan micro-interactions
- **UI/UX**: Modern, clean, dan professional

## 🔥 Integrasi Firebase

Aplikasi mobile terhubung dengan **Firebase project yang sama dengan Web**:
- **Project ID**: `stockmate-dc136`
- **Collections**: 
  - `products`: Produk dan stok
  - `categories`: Kategori produk
  - `transactions`: Transaksi penjualan
  - `staff`: Data karyawan

### Data Sync Real-time
- Semua perubahan di Web langsung terlihat di Mobile
- Semua transaksi di Mobile langsung tersinkron ke Web
- **ONE UNIFIED SYSTEM** 🎉

## 🚀 Cara Menjalankan

### Prerequisites
- Flutter SDK (>=3.1.0)
- Firebase CLI (optional, sudah di-setup)
- Android Studio / VS Code
- Android emulator atau device fisik

### Instalasi

1. Install dependencies:
```bash
cd mobile
flutter pub get
```

2. Run the app:
```bash
flutter run
```

## 📱 Akun Demo

```
Email: admin@stockmate.com
Password: admin123
```

## 📊 Flow Penggunaan

### Membuat Transaksi Baru:
1. Buka tab **POS**
2. Pilih produk dari grid (klik untuk tambah ke keranjang)
3. Produk akan masuk keranjang dengan quantity 1
4. Klik lagi untuk menambah quantity
5. Review total di bagian bawah
6. Klik **Checkout**
7. Pilih metode pembayaran
8. Jika Tunai: Input jumlah bayar (kembalian otomatis dihitung)
9. Klik **Proses**
10. ✅ Transaksi tersimpan, stok berkurang otomatis

### Cek Stok Produk:
1. Buka tab **Stok**
2. Lihat semua produk dengan status (Tersedia/Rendah/Habis)
3. Gunakan search untuk mencari produk tertentu
4. Produk dengan stok rendah/habis ditandai dengan warna berbeda

### Lihat Riwayat:
1. Buka tab **Dashboard** → Klik "Lihat Semua" di Transaksi Terbaru
   ATAU klik "Riwayat" di Quick Actions
2. Scroll untuk melihat semua transaksi
3. Gunakan search untuk mencari transaksi tertentu
4. Tap pada transaksi untuk melihat detail lengkap

## 🔧 Teknologi

- **Framework**: Flutter 3.x
- **State Management**: flutter_riverpod
- **Backend**: Firebase (Auth, Firestore, Storage)
- **UI Fonts**: Google Fonts (Inter, Poppins)
- **Date Formatting**: intl
- **Barcode Scanner**: mobile_scanner (ready, belum diimplementasi)

## 📁 Struktur Project

```
lib/
├── data/
│   └── services/
│       └── firestore_service.dart      # Firebase CRUD operations
├── presentation/
│   └── screens/
│       ├── auth/
│       │   └── login_screen.dart       # Login page
│       ├── home/
│       │   ├── home_screen.dart        # Main dashboard
│       │   └── transaction_history_screen.dart
│       ├── pos/
│       │   └── pos_screen.dart         # Point of Sale
│       ├── stock/
│       │   └── stock_screen.dart       # Inventory management
│       ├── profile/
│       │   └── profile_screen.dart     # User profile
│       └── splash_screen.dart
├── firebase_options.dart               # Firebase configuration
└── main.dart                          # Entry point
```

## 🎯 Future Development

- [ ] Barcode scanner untuk cari produk cepat
- [ ] Print struk bluetooth printer
- [ ] Report & analytics di mobile
- [ ] Offline mode dengan local storage
- [ ] Push notifications untuk stok rendah
- [ ] Multi-user management
- [ ] Export data to Excel/PDF

## 📝 Notes

- Aplikasi ini **FULL FUNCTIONAL** dan terintegrasi penuh dengan Web
- Real-time sync antara Mobile dan Web
- Data konsisten di semua platform
- Desain profesional dan modern
- Siap untuk production deployment

## 🤝 Sinkronisasi Web-Mobile

| Fitur | Web | Mobile | Sync |
|-------|-----|--------|------|
| Login | ✅ | ✅ | ✅ |
| Dashboard Stats | ✅ | ✅ | ✅ Real-time |
| Produk (View) | ✅ | ✅ | ✅ Real-time |
| Produk (Add/Edit/Delete) | ✅ | ⏳ | - |
| Kategori (View) | ✅ | ✅ | ✅ Real-time |
| Transaksi (Create) | ✅ | ✅ | ✅ Real-time |
| Transaksi (View) | ✅ | ✅ | ✅ Real-time |
| Reports | ✅ | ⏳ | - |
| Staff Management | ✅ | ⏳ | - |

**Legend:**
- ✅ = Implemented & Working
- ⏳ = Planned for next version
- Real-time = Auto-sync antar platform

---

**Version**: 1.0.0  
**Last Updated**: 2026-01-15  
**Developer**: StockMate Team
