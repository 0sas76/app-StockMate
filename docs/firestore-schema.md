# 📋 Firestore Database Schema - StockMate

Dokumen ini menjelaskan struktur data untuk Cloud Firestore yang digunakan oleh Web Dashboard dan Mobile App.

---

## 📊 Collections Overview

```
firestore/
├── users/                  # Akun pengguna (Owner & Staff)
├── stores/                 # Informasi toko
├── products/               # Katalog produk
├── categories/             # Kategori produk
├── transactions/           # Transaksi penjualan
├── transaction_items/      # Item dalam transaksi (subcollection)
└── inventory_logs/         # Log perubahan stok
```

---

## 👤 Users Collection

Path: `/users/{userId}`

```typescript
interface User {
  // Identitas
  uid: string;                    // Firebase Auth UID
  email: string;                  // Email pengguna
  displayName: string;            // Nama tampilan
  photoURL?: string;              // URL foto profil (Firebase Storage)
  phone?: string;                 // Nomor telepon
  
  // Role & Access
  role: 'owner' | 'staff';        // Peran pengguna
  storeId: string;                // ID toko yang dikelola
  permissions: string[];          // Array permission: ['pos', 'inventory', 'reports']
  
  // Status
  isActive: boolean;              // Status aktif/nonaktif
  lastLoginAt: Timestamp;         // Waktu login terakhir
  
  // Metadata
  createdAt: Timestamp;           // Waktu pembuatan akun
  updatedAt: Timestamp;           // Waktu update terakhir
  createdBy?: string;             // UID pembuat (untuk staff)
}
```

### Contoh Data:
```json
{
  "uid": "abc123xyz",
  "email": "owner@stockmate.id",
  "displayName": "Budi Santoso",
  "photoURL": "https://storage.googleapis.com/.../profile.jpg",
  "phone": "+6281234567890",
  "role": "owner",
  "storeId": "store_001",
  "permissions": ["pos", "inventory", "reports", "staff_management"],
  "isActive": true,
  "lastLoginAt": "2024-01-15T10:30:00Z",
  "createdAt": "2024-01-01T08:00:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

---

## 🏪 Stores Collection

Path: `/stores/{storeId}`

```typescript
interface Store {
  // Identitas
  id: string;                     // ID unik toko
  name: string;                   // Nama toko
  description?: string;           // Deskripsi toko
  logo?: string;                  // URL logo (Firebase Storage)
  
  // Kontak & Alamat
  address: {
    street: string;               // Alamat jalan
    city: string;                 // Kota
    province: string;             // Provinsi
    postalCode: string;           // Kode pos
    country: string;              // Negara (default: Indonesia)
  };
  phone: string;                  // Nomor telepon toko
  email?: string;                 // Email toko
  
  // Pengaturan
  settings: {
    currency: string;             // Mata uang (default: IDR)
    taxRate: number;              // Persentase pajak (0-100)
    lowStockThreshold: number;    // Batas minimum stok untuk peringatan
    receiptFooter?: string;       // Teks footer struk
  };
  
  // Ownership
  ownerId: string;                // UID pemilik toko
  staffIds: string[];             // Array UID staff
  
  // Metadata
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### Contoh Data:
```json
{
  "id": "store_001",
  "name": "Toko Sejahtera",
  "description": "Toko kelontong & kebutuhan sehari-hari",
  "logo": "https://storage.googleapis.com/.../logo.png",
  "address": {
    "street": "Jl. Merdeka No. 123",
    "city": "Jakarta Selatan",
    "province": "DKI Jakarta",
    "postalCode": "12345",
    "country": "Indonesia"
  },
  "phone": "+6221-1234567",
  "email": "toko@sejahtera.id",
  "settings": {
    "currency": "IDR",
    "taxRate": 11,
    "lowStockThreshold": 10,
    "receiptFooter": "Terima kasih telah berbelanja!"
  },
  "ownerId": "abc123xyz",
  "staffIds": ["staff_001", "staff_002"],
  "createdAt": "2024-01-01T08:00:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

---

## 📦 Products Collection

Path: `/products/{productId}`

```typescript
interface Product {
  // Identitas
  id: string;                     // ID unik produk
  storeId: string;                // ID toko pemilik
  
  // Informasi Produk
  name: string;                   // Nama produk
  description?: string;           // Deskripsi produk
  sku: string;                    // Stock Keeping Unit (kode unik)
  barcode?: string;               // Barcode (EAN-13, UPC, dll)
  
  // Kategori
  categoryId: string;             // ID kategori
  categoryName: string;           // Nama kategori (denormalized)
  
  // Harga
  costPrice: number;              // Harga modal
  sellingPrice: number;           // Harga jual
  discountPrice?: number;         // Harga diskon (opsional)
  discountEndDate?: Timestamp;    // Batas waktu diskon
  
  // Stok
  stock: number;                  // Jumlah stok saat ini
  minStock: number;               // Stok minimum (untuk alert)
  unit: string;                   // Satuan (pcs, kg, liter, dll)
  
  // Media
  images: string[];               // Array URL gambar (Firebase Storage)
  thumbnailURL?: string;          // URL thumbnail
  
  // Status
  isActive: boolean;              // Produk aktif/nonaktif
  isFeatured: boolean;            // Produk unggulan
  
  // Metadata
  createdAt: Timestamp;
  updatedAt: Timestamp;
  createdBy: string;              // UID pembuat
  updatedBy: string;              // UID pengubah terakhir
}
```

### Contoh Data:
```json
{
  "id": "prod_001",
  "storeId": "store_001",
  "name": "Indomie Goreng Original",
  "description": "Mie goreng instant favorit Indonesia",
  "sku": "INDOMIE-GRG-001",
  "barcode": "8996001010101",
  "categoryId": "cat_001",
  "categoryName": "Makanan Instan",
  "costPrice": 2500,
  "sellingPrice": 3500,
  "discountPrice": null,
  "stock": 150,
  "minStock": 20,
  "unit": "pcs",
  "images": [
    "https://storage.googleapis.com/.../indomie-1.jpg"
  ],
  "thumbnailURL": "https://storage.googleapis.com/.../indomie-thumb.jpg",
  "isActive": true,
  "isFeatured": true,
  "createdAt": "2024-01-01T08:00:00Z",
  "updatedAt": "2024-01-15T10:30:00Z",
  "createdBy": "abc123xyz",
  "updatedBy": "abc123xyz"
}
```

---

## 🏷️ Categories Collection

Path: `/categories/{categoryId}`

```typescript
interface Category {
  id: string;                     // ID unik kategori
  storeId: string;                // ID toko
  name: string;                   // Nama kategori
  description?: string;           // Deskripsi
  icon?: string;                  // Nama icon (dari icon library)
  color?: string;                 // Warna HEX untuk UI
  parentId?: string;              // ID parent (untuk sub-kategori)
  order: number;                  // Urutan tampilan
  productCount: number;           // Jumlah produk (denormalized)
  isActive: boolean;              // Status aktif
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### Contoh Data:
```json
{
  "id": "cat_001",
  "storeId": "store_001",
  "name": "Makanan Instan",
  "description": "Mie instan, bubur instan, dll",
  "icon": "food",
  "color": "#FF6B35",
  "parentId": null,
  "order": 1,
  "productCount": 25,
  "isActive": true,
  "createdAt": "2024-01-01T08:00:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

---

## 🧾 Transactions Collection

Path: `/transactions/{transactionId}`

```typescript
interface Transaction {
  // Identitas
  id: string;                     // ID unik transaksi
  storeId: string;                // ID toko
  transactionNumber: string;      // Nomor transaksi (untuk struk): TRX-20240115-001
  
  // Waktu
  transactionDate: Timestamp;     // Waktu transaksi
  
  // Item (denormalized summary)
  itemCount: number;              // Jumlah jenis item
  totalQuantity: number;          // Total kuantitas semua item
  
  // Keuangan
  subtotal: number;               // Total sebelum diskon & pajak
  discountAmount: number;         // Potongan diskon
  taxAmount: number;              // Jumlah pajak
  grandTotal: number;             // Total akhir
  
  // Pembayaran
  paymentMethod: 'cash' | 'card' | 'qris' | 'transfer';
  paymentStatus: 'pending' | 'completed' | 'refunded' | 'cancelled';
  amountPaid: number;             // Jumlah yang dibayar
  changeAmount: number;           // Kembalian (untuk cash)
  
  // Pelanggan (opsional)
  customerId?: string;            // ID pelanggan
  customerName?: string;          // Nama pelanggan
  
  // Staff
  cashierId: string;              // UID kasir
  cashierName: string;            // Nama kasir (denormalized)
  
  // Notes
  notes?: string;                 // Catatan tambahan
  
  // Offline Sync
  isOffline: boolean;             // Apakah transaksi dari offline mode
  syncedAt?: Timestamp;           // Waktu sinkronisasi
  localId?: string;               // ID lokal (untuk offline)
  
  // Metadata
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### Subcollection: Transaction Items

Path: `/transactions/{transactionId}/items/{itemId}`

```typescript
interface TransactionItem {
  id: string;                     // ID unik item
  productId: string;              // ID produk
  productName: string;            // Nama produk (denormalized)
  sku: string;                    // SKU produk
  barcode?: string;               // Barcode
  
  quantity: number;               // Jumlah item
  unit: string;                   // Satuan
  
  unitPrice: number;              // Harga satuan saat transaksi
  discountPercent: number;        // Diskon per item (%)
  discountAmount: number;         // Potongan diskon
  subtotal: number;               // Total item (qty * unitPrice - discount)
  
  // Profit tracking
  costPrice: number;              // Harga modal saat transaksi
  profitMargin: number;           // Margin keuntungan
}
```

### Contoh Data Transaksi:
```json
{
  "id": "trx_001",
  "storeId": "store_001",
  "transactionNumber": "TRX-20240115-001",
  "transactionDate": "2024-01-15T14:30:00Z",
  "itemCount": 3,
  "totalQuantity": 5,
  "subtotal": 50000,
  "discountAmount": 5000,
  "taxAmount": 4950,
  "grandTotal": 49950,
  "paymentMethod": "cash",
  "paymentStatus": "completed",
  "amountPaid": 50000,
  "changeAmount": 50,
  "cashierId": "staff_001",
  "cashierName": "Ani Wulandari",
  "isOffline": false,
  "createdAt": "2024-01-15T14:30:00Z",
  "updatedAt": "2024-01-15T14:30:00Z"
}
```

---

## 📝 Inventory Logs Collection

Path: `/inventory_logs/{logId}`

Untuk melacak semua perubahan stok (masuk/keluar).

```typescript
interface InventoryLog {
  id: string;                     // ID unik log
  storeId: string;                // ID toko
  productId: string;              // ID produk
  productName: string;            // Nama produk (denormalized)
  
  // Perubahan
  type: 'in' | 'out' | 'adjustment' | 'return';
  reason: string;                 // Alasan: 'sale', 'purchase', 'damaged', 'expired', 'correction', 'return'
  
  // Kuantitas
  previousStock: number;          // Stok sebelumnya
  quantityChanged: number;        // Jumlah perubahan (+/-)
  newStock: number;               // Stok setelah perubahan
  
  // Referensi
  referenceType?: 'transaction' | 'purchase_order' | 'manual';
  referenceId?: string;           // ID transaksi/PO terkait
  
  // Notes
  notes?: string;                 // Catatan
  
  // User
  performedBy: string;            // UID yang melakukan
  performedByName: string;        // Nama (denormalized)
  
  // Metadata
  createdAt: Timestamp;
}
```

### Contoh Data:
```json
{
  "id": "log_001",
  "storeId": "store_001",
  "productId": "prod_001",
  "productName": "Indomie Goreng Original",
  "type": "out",
  "reason": "sale",
  "previousStock": 152,
  "quantityChanged": -2,
  "newStock": 150,
  "referenceType": "transaction",
  "referenceId": "trx_001",
  "performedBy": "staff_001",
  "performedByName": "Ani Wulandari",
  "createdAt": "2024-01-15T14:30:00Z"
}
```

---

## 🔐 Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper functions
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isOwner(storeId) {
      return isAuthenticated() && 
        get(/databases/$(database)/documents/stores/$(storeId)).data.ownerId == request.auth.uid;
    }
    
    function isStoreStaff(storeId) {
      return isAuthenticated() && 
        (isOwner(storeId) || 
         request.auth.uid in get(/databases/$(database)/documents/stores/$(storeId)).data.staffIds);
    }
    
    function isOwnUser(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }
    
    // Users - can only read/write own data
    match /users/{userId} {
      allow read: if isOwnUser(userId);
      allow create: if isOwnUser(userId);
      allow update: if isOwnUser(userId);
      allow delete: if false; // Users can't delete themselves
    }
    
    // Stores - owner full access, staff read only
    match /stores/{storeId} {
      allow read: if isStoreStaff(storeId);
      allow write: if isOwner(storeId);
    }
    
    // Products - staff can read, owner can write
    match /products/{productId} {
      allow read: if isAuthenticated();
      allow create, update: if isOwner(resource.data.storeId);
      allow delete: if isOwner(resource.data.storeId);
    }
    
    // Categories - same as products
    match /categories/{categoryId} {
      allow read: if isAuthenticated();
      allow write: if isOwner(resource.data.storeId);
    }
    
    // Transactions - staff can create, owner can read all
    match /transactions/{transactionId} {
      allow read: if isStoreStaff(resource.data.storeId);
      allow create: if isStoreStaff(request.resource.data.storeId);
      allow update: if isOwner(resource.data.storeId);
      allow delete: if false; // Transactions can't be deleted
      
      // Transaction items subcollection
      match /items/{itemId} {
        allow read: if isStoreStaff(get(/databases/$(database)/documents/transactions/$(transactionId)).data.storeId);
        allow write: if isStoreStaff(get(/databases/$(database)/documents/transactions/$(transactionId)).data.storeId);
      }
    }
    
    // Inventory logs - staff can create, all staff can read
    match /inventory_logs/{logId} {
      allow read: if isStoreStaff(resource.data.storeId);
      allow create: if isStoreStaff(request.resource.data.storeId);
      allow update, delete: if false; // Logs are immutable
    }
  }
}
```

---

## 📊 Firestore Indexes

Tambahkan indexes berikut di Firebase Console untuk query yang optimal:

### Products Collection
```
Collection: products
Fields: storeId (Ascending), categoryId (Ascending), name (Ascending)
```

```
Collection: products
Fields: storeId (Ascending), isActive (Ascending), stock (Ascending)
```

### Transactions Collection
```
Collection: transactions
Fields: storeId (Ascending), transactionDate (Descending)
```

```
Collection: transactions
Fields: storeId (Ascending), cashierId (Ascending), transactionDate (Descending)
```

```
Collection: transactions
Fields: storeId (Ascending), paymentStatus (Ascending), createdAt (Descending)
```

### Inventory Logs Collection
```
Collection: inventory_logs
Fields: storeId (Ascending), productId (Ascending), createdAt (Descending)
```

---

## 🔄 Data Sync Strategy

### Mobile Offline Support

1. **Local Storage**: Gunakan `sqflite` atau `hive` untuk cache data lokal
2. **Pending Transactions**: Simpan transaksi offline dengan `isOffline: true`
3. **Sync Queue**: Saat online, proses semua transaksi pending
4. **Conflict Resolution**: Server-wins strategy dengan timestamp check

### Real-time Listeners

```typescript
// Web Dashboard - Listen to transactions
const unsubscribe = onSnapshot(
  query(
    collection(db, 'transactions'),
    where('storeId', '==', currentStoreId),
    where('transactionDate', '>=', startOfToday),
    orderBy('transactionDate', 'desc')
  ),
  (snapshot) => {
    // Update UI dengan data terbaru
  }
);
```

---

## 📝 Notes

- Semua harga disimpan dalam satuan terkecil (Rupiah, bukan ribu)
- Gunakan `Timestamp` Firebase untuk semua field tanggal/waktu
- Field yang di-denormalized (`categoryName`, `cashierName`, dll) harus di-update saat data asli berubah
- Untuk laporan yang kompleks, pertimbangkan menggunakan Cloud Functions untuk aggregation
