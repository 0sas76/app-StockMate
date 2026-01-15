'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    Package,
    AlertTriangle,
    TrendingUp,
    Receipt,
    DollarSign,
    ArrowUpRight,
    ArrowDownRight,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { collection, query, getDocs, where, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { productsService, Product } from '@/lib/firestore-services';
import { formatCurrency } from '@/lib/utils';

interface Transaction {
    id: string;
    customerName: string;
    items: any[];
    total: number;
    status: string;
    createdAt: Timestamp;
}

export default function DashboardPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalProducts: 0,
        lowStock: 0,
        todayRevenue: 0,
        todayTransactions: 0,
    });
    const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([]);
    const [lowStockProducts, setLowStockProducts] = useState<Product[]>([]);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            // Fetch products using service
            const products = await productsService.getAll();

            // Helper to safely parse numbers
            const getNum = (val: any) => {
                const num = parseFloat(val);
                return isNaN(num) ? 0 : num;
            };

            // Calculate stats
            const totalProducts = products.length;

            const lowStock = products.filter((p) => {
                const stock = getNum(p.stock);
                const minStock = getNum(p.minStock);
                return stock <= minStock;
            }).length;

            const lowStockList = products
                .filter((p) => {
                    const stock = getNum(p.stock);
                    const minStock = getNum(p.minStock);
                    return stock <= minStock;
                })
                .sort((a, b) => getNum(a.stock) - getNum(b.stock))
                .slice(0, 4);

            // Fetch today's transactions
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const todayTimestamp = Timestamp.fromDate(today);

            const transactionsSnap = await getDocs(
                query(
                    collection(db, 'transactions'),
                    where('createdAt', '>=', todayTimestamp)
                )
            );

            const transactions = transactionsSnap.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            })) as Transaction[];

            const todayRevenue = transactions
                .filter((t) => t.status === 'completed')
                .reduce((sum, t) => sum + getNum(t.total), 0);

            const todayTransactions = transactions.length;

            // Get recent transactions (last 4)
            const recentTrx = transactions
                .sort((a, b) => b.createdAt.seconds - a.createdAt.seconds)
                .slice(0, 4);

            setStats({
                totalProducts,
                lowStock,
                todayRevenue,
                todayTransactions,
            });
            setLowStockProducts(lowStockList);
            setRecentTransactions(recentTrx);
        } catch (error) {
            console.error('Error loading dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatTime = (timestamp: Timestamp) => {
        const date = timestamp.toDate();
        return date.toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const statsCards = [
        {
            title: 'Total Produk',
            value: loading ? '...' : stats.totalProducts.toString(),
            icon: Package,
            description: 'produk terdaftar',
        },
        {
            title: 'Stok Menipis',
            value: loading ? '...' : stats.lowStock.toString(),
            icon: AlertTriangle,
            description: 'butuh restock',
            negative: stats.lowStock > 0,
        },
        {
            title: 'Penjualan Hari Ini',
            value: loading ? '...' : formatCurrency(stats.todayRevenue),
            icon: TrendingUp,
            description: 'pendapatan',
        },
        {
            title: 'Transaksi Hari Ini',
            value: loading ? '...' : stats.todayTransactions.toString(),
            icon: Receipt,
            description: 'transaksi',
        },
    ];

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">
                    Selamat datang kembali! Berikut ringkasan toko hari ini.
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {statsCards.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground">{stat.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Content Grid */}
            <div className="grid gap-6 md:grid-cols-2">
                {/* Recent Transactions */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Receipt className="h-5 w-5" />
                            Transaksi Terbaru
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center text-muted-foreground py-8">
                                Memuat...
                            </div>
                        ) : recentTransactions.length === 0 ? (
                            <div className="text-center text-muted-foreground py-8">
                                Belum ada transaksi hari ini
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {recentTransactions.map((trx) => (
                                    <div
                                        key={trx.id}
                                        className="flex items-center justify-between rounded-lg border p-3"
                                    >
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium">{trx.id}</p>
                                            <p className="text-xs text-muted-foreground">
                                                {trx.customerName} • {trx.items.length} item
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-medium">
                                                {formatCurrency(trx.total)}
                                            </p>
                                            <Badge
                                                variant={
                                                    trx.status === 'completed'
                                                        ? 'default'
                                                        : 'secondary'
                                                }
                                                className="text-xs"
                                            >
                                                {trx.status === 'completed' ? 'Selesai' : 'Pending'}
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Low Stock Alert */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <AlertTriangle className="h-5 w-5 text-amber-500" />
                            Stok Menipis
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center text-muted-foreground py-8">
                                Memuat...
                            </div>
                        ) : lowStockProducts.length === 0 ? (
                            <div className="text-center text-muted-foreground py-8">
                                Semua produk stok aman 👍
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {lowStockProducts.map((product) => (
                                    <div
                                        key={product.id}
                                        className="flex items-center justify-between rounded-lg border border-amber-200 bg-amber-50 p-3 dark:border-amber-900 dark:bg-amber-950"
                                    >
                                        <div>
                                            <p className="text-sm font-medium">{product.name}</p>
                                            <p className="text-xs text-muted-foreground">
                                                Min. stok: {product.minStock}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-lg font-bold text-amber-600">
                                                {product.stock}
                                            </p>
                                            <p className="text-xs text-muted-foreground">tersisa</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Quick Actions */}
            <Card>
                <CardHeader>
                    <CardTitle>Aksi Cepat</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                        <button
                            onClick={() => router.push('/dashboard/products')}
                            className="flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors hover:bg-accent hover:border-primary"
                        >
                            <Package className="h-8 w-8 text-primary" />
                            <span className="text-sm font-medium">Tambah Produk</span>
                        </button>
                        <button
                            onClick={() => router.push('/dashboard/transactions')}
                            className="flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors hover:bg-accent hover:border-primary"
                        >
                            <Receipt className="h-8 w-8 text-primary" />
                            <span className="text-sm font-medium">Buat Transaksi</span>
                        </button>
                        <button
                            onClick={() => router.push('/dashboard/reports')}
                            className="flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors hover:bg-accent hover:border-primary"
                        >
                            <TrendingUp className="h-8 w-8 text-primary" />
                            <span className="text-sm font-medium">Lihat Laporan</span>
                        </button>
                        <button
                            onClick={() => router.push('/dashboard/products')}
                            className="flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors hover:bg-accent hover:border-primary"
                        >
                            <DollarSign className="h-8 w-8 text-primary" />
                            <span className="text-sm font-medium">Update Stok</span>
                        </button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
