import { Timestamp } from 'firebase/firestore';

// User types
export interface User {
    uid: string;
    email: string;
    displayName: string;
    photoURL?: string;
    phone?: string;
    role: 'owner' | 'staff';
    storeId: string;
    permissions: string[];
    isActive: boolean;
    lastLoginAt: Timestamp;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    createdBy?: string;
}

// Store types
export interface StoreAddress {
    street: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
}

export interface StoreSettings {
    currency: string;
    taxRate: number;
    lowStockThreshold: number;
    receiptFooter?: string;
}

export interface Store {
    id: string;
    name: string;
    description?: string;
    logo?: string;
    address: StoreAddress;
    phone: string;
    email?: string;
    settings: StoreSettings;
    ownerId: string;
    staffIds: string[];
    createdAt: Timestamp;
    updatedAt: Timestamp;
}

// Product types
export interface Product {
    id: string;
    storeId: string;
    name: string;
    description?: string;
    sku: string;
    barcode?: string;
    categoryId: string;
    categoryName: string;
    costPrice: number;
    sellingPrice: number;
    discountPrice?: number;
    discountEndDate?: Timestamp;
    stock: number;
    minStock: number;
    unit: string;
    images: string[];
    thumbnailURL?: string;
    isActive: boolean;
    isFeatured: boolean;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    createdBy: string;
    updatedBy: string;
}

// Category types
export interface Category {
    id: string;
    storeId: string;
    name: string;
    description?: string;
    icon?: string;
    color?: string;
    parentId?: string;
    order: number;
    productCount: number;
    isActive: boolean;
    createdAt: Timestamp;
    updatedAt: Timestamp;
}

// Transaction types
export type PaymentMethod = 'cash' | 'card' | 'qris' | 'transfer';
export type PaymentStatus = 'pending' | 'completed' | 'refunded' | 'cancelled';

export interface Transaction {
    id: string;
    storeId: string;
    transactionNumber: string;
    transactionDate: Timestamp;
    itemCount: number;
    totalQuantity: number;
    subtotal: number;
    discountAmount: number;
    taxAmount: number;
    grandTotal: number;
    paymentMethod: PaymentMethod;
    paymentStatus: PaymentStatus;
    amountPaid: number;
    changeAmount: number;
    customerId?: string;
    customerName?: string;
    cashierId: string;
    cashierName: string;
    notes?: string;
    isOffline: boolean;
    syncedAt?: Timestamp;
    localId?: string;
    createdAt: Timestamp;
    updatedAt: Timestamp;
}

export interface TransactionItem {
    id: string;
    productId: string;
    productName: string;
    sku: string;
    barcode?: string;
    quantity: number;
    unit: string;
    unitPrice: number;
    discountPercent: number;
    discountAmount: number;
    subtotal: number;
    costPrice: number;
    profitMargin: number;
}

// Inventory log types
export type InventoryLogType = 'in' | 'out' | 'adjustment' | 'return';
export type InventoryLogReason = 'sale' | 'purchase' | 'damaged' | 'expired' | 'correction' | 'return';

export interface InventoryLog {
    id: string;
    storeId: string;
    productId: string;
    productName: string;
    type: InventoryLogType;
    reason: InventoryLogReason;
    previousStock: number;
    quantityChanged: number;
    newStock: number;
    referenceType?: 'transaction' | 'purchase_order' | 'manual';
    referenceId?: string;
    notes?: string;
    performedBy: string;
    performedByName: string;
    createdAt: Timestamp;
}

// Dashboard stats
export interface DashboardStats {
    totalProducts: number;
    lowStockProducts: number;
    todaySales: number;
    todayTransactions: number;
    monthlyRevenue: number;
    monthlyProfit: number;
}
