import {
    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    getDocs,
    query,
    where,
    serverTimestamp,
    Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';

// ===================== PRODUCTS =====================
export interface Product {
    id?: string;
    name: string;
    sku: string;
    barcode?: string;
    category: string;
    costPrice: number;
    sellingPrice: number;
    stock: number;
    minStock: number;
    status: 'active' | 'inactive';
    createdAt?: Timestamp;
    updatedAt?: Timestamp;
}

export const productsService = {
    // Get all products
    async getAll(): Promise<Product[]> {
        const productsCol = collection(db, 'products');
        const snapshot = await getDocs(productsCol);
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as Product));
    },

    // Add product
    async add(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
        const docRef = await addDoc(collection(db, 'products'), {
            ...product,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        });
        return docRef.id;
    },

    // Update product
    async update(id: string, product: Partial<Product>): Promise<void> {
        const productRef = doc(db, 'products', id);
        await updateDoc(productRef, {
            ...product,
            updatedAt: serverTimestamp(),
        });
    },

    // Delete product
    async delete(id: string): Promise<void> {
        const productRef = doc(db, 'products', id);
        await deleteDoc(productRef);
    },

    // Get products by category
    async getByCategory(categoryName: string): Promise<Product[]> {
        const productsCol = collection(db, 'products');
        const q = query(productsCol, where('category', '==', categoryName));
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as Product));
    },
};

// ===================== CATEGORIES =====================
export interface Category {
    id?: string;
    name: string;
    icon?: string;
    color?: string;
    productCount?: number;
    createdAt?: Timestamp;
    updatedAt?: Timestamp;
}

export const categoriesService = {
    // Get all categories
    async getAll(): Promise<Category[]> {
        const categoriesCol = collection(db, 'categories');
        const snapshot = await getDocs(categoriesCol);
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as Category));
    },

    // Add category
    async add(category: Omit<Category, 'id' | 'createdAt' | 'updatedAt' | 'productCount'>): Promise<string> {
        const docRef = await addDoc(collection(db, 'categories'), {
            ...category,
            productCount: 0,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        });
        return docRef.id;
    },

    // Update category
    async update(id: string, category: Partial<Category>): Promise<void> {
        const categoryRef = doc(db, 'categories', id);
        await updateDoc(categoryRef, {
            ...category,
            updatedAt: serverTimestamp(),
        });
    },

    // Delete category
    async delete(id: string): Promise<void> {
        const categoryRef = doc(db, 'categories', id);
        await deleteDoc(categoryRef);
    },
};

// ===================== STAFF =====================
export interface Staff {
    id?: string;
    name: string;
    email: string;
    phone: string;
    role: 'owner' | 'manager' | 'cashier' | 'warehouse';
    status: 'active' | 'inactive';
    lastLogin?: Timestamp;
    createdAt?: Timestamp;
    updatedAt?: Timestamp;
}

export const staffService = {
    // Get all staff
    async getAll(): Promise<Staff[]> {
        const staffCol = collection(db, 'staff');
        const snapshot = await getDocs(staffCol);
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as Staff));
    },

    // Add staff
    async add(staff: Omit<Staff, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
        const docRef = await addDoc(collection(db, 'staff'), {
            ...staff,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        });
        return docRef.id;
    },

    // Update staff
    async update(id: string, staff: Partial<Staff>): Promise<void> {
        const staffRef = doc(db, 'staff', id);
        await updateDoc(staffRef, {
            ...staff,
            updatedAt: serverTimestamp(),
        });
    },

    // Delete staff
    async delete(id: string): Promise<void> {
        const staffRef = doc(db, 'staff', id);
        await deleteDoc(staffRef);
    },
};

// ===================== TRANSACTIONS =====================
export interface TransactionItem {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    subtotal: number;
}

export interface Transaction {
    id?: string;
    transactionNumber: string;
    date: Timestamp;
    customerId?: string;
    customerName?: string;
    cashierId?: string;
    cashierName: string;
    items: TransactionItem[];
    subtotal: number;
    tax: number;
    discount: number;
    total: number;
    paymentMethod: 'cash' | 'card' | 'qris';
    paymentAmount: number;
    change: number;
    status: 'completed' | 'pending' | 'cancelled' | 'refunded';
    notes?: string;
    createdAt?: Timestamp;
    updatedAt?: Timestamp;
}

export const transactionsService = {
    // Get all transactions
    async getAll(): Promise<Transaction[]> {
        const transactionsCol = collection(db, 'transactions');
        const snapshot = await getDocs(transactionsCol);
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as Transaction));
    },

    // Add transaction
    async add(transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt' | 'transactionNumber'>): Promise<string> {
        // Generate transaction number
        const now = new Date();
        const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
        const timeStr = now.getTime().toString().slice(-4);
        const transactionNumber = `TRX-${dateStr}-${timeStr}`;

        const docRef = await addDoc(collection(db, 'transactions'), {
            ...transaction,
            transactionNumber,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        });

        // Update product stock
        for (const item of transaction.items) {
            const productRef = doc(db, 'products', item.productId);
            const products = await productsService.getAll();
            const product = products.find(p => p.id === item.productId);
            if (product) {
                await updateDoc(productRef, {
                    stock: product.stock - item.quantity,
                    updatedAt: serverTimestamp(),
                });
            }
        }

        return docRef.id;
    },

    // Update transaction (mainly for refunds)
    async update(id: string, transaction: Partial<Transaction>): Promise<void> {
        const transactionRef = doc(db, 'transactions', id);
        await updateDoc(transactionRef, {
            ...transaction,
            updatedAt: serverTimestamp(),
        });
    },

    // Get transaction by date range
    async getByDateRange(startDate: Date, endDate: Date): Promise<Transaction[]> {
        const transactionsCol = collection(db, 'transactions');
        const q = query(
            transactionsCol,
            where('date', '>=', Timestamp.fromDate(startDate)),
            where('date', '<=', Timestamp.fromDate(endDate))
        );
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as Transaction));
    },

    // Get transactions by status
    async getByStatus(status: Transaction['status']): Promise<Transaction[]> {
        const transactionsCol = collection(db, 'transactions');
        const q = query(transactionsCol, where('status', '==', status));
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as Transaction));
    },
};
