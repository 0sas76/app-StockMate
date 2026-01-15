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

// Stats cards data (will be fetched from Firebase later)
const stats = [
    {
        title: 'Total Produk',
        value: '248',
        change: '+12',
        changeType: 'positive',
        icon: Package,
        description: 'dari bulan lalu',
    },
    {
        title: 'Stok Menipis',
        value: '8',
        change: '+3',
        changeType: 'negative',
        icon: AlertTriangle,
        description: 'butuh restock',
    },
    {
        title: 'Penjualan Hari Ini',
        value: 'Rp 2.450.000',
        change: '+18%',
        changeType: 'positive',
        icon: TrendingUp,
        description: 'dari kemarin',
    },
    {
        title: 'Transaksi Hari Ini',
        value: '34',
        change: '+5',
        changeType: 'positive',
        icon: Receipt,
        description: 'transaksi',
    },
];

// Recent transactions (sample data)
const recentTransactions = [
    {
        id: 'TRX-20240115-001',
        customer: 'Walk-in Customer',
        items: 5,
        total: 'Rp 125.000',
        status: 'completed',
        time: '10:30',
    },
    {
        id: 'TRX-20240115-002',
        customer: 'Ibu Sarah',
        items: 3,
        total: 'Rp 78.500',
        status: 'completed',
        time: '11:15',
    },
    {
        id: 'TRX-20240115-003',
        customer: 'Pak Ahmad',
        items: 8,
        total: 'Rp 245.000',
        status: 'completed',
        time: '12:00',
    },
    {
        id: 'TRX-20240115-004',
        customer: 'Walk-in Customer',
        items: 2,
        total: 'Rp 35.000',
        status: 'pending',
        time: '12:45',
    },
];

// Low stock products (sample data)
const lowStockProducts = [
    { name: 'Indomie Goreng', stock: 5, minStock: 20 },
    { name: 'Telur Ayam 1kg', stock: 3, minStock: 10 },
    { name: 'Minyak Goreng 2L', stock: 8, minStock: 15 },
    { name: 'Gula Pasir 1kg', stock: 4, minStock: 10 },
];

export default function DashboardPage() {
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
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <div className="flex items-center gap-1 text-xs">
                                {stat.changeType === 'positive' ? (
                                    <ArrowUpRight className="h-3 w-3 text-green-500" />
                                ) : (
                                    <ArrowDownRight className="h-3 w-3 text-red-500" />
                                )}
                                <span
                                    className={
                                        stat.changeType === 'positive'
                                            ? 'text-green-500'
                                            : 'text-red-500'
                                    }
                                >
                                    {stat.change}
                                </span>
                                <span className="text-muted-foreground">{stat.description}</span>
                            </div>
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
                        <div className="space-y-4">
                            {recentTransactions.map((trx) => (
                                <div
                                    key={trx.id}
                                    className="flex items-center justify-between rounded-lg border p-3"
                                >
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium">{trx.id}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {trx.customer} • {trx.items} item
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-medium">{trx.total}</p>
                                        <Badge
                                            variant={trx.status === 'completed' ? 'default' : 'secondary'}
                                            className="text-xs"
                                        >
                                            {trx.status === 'completed' ? 'Selesai' : 'Pending'}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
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
                        <div className="space-y-4">
                            {lowStockProducts.map((product) => (
                                <div
                                    key={product.name}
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
                        <button className="flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors hover:bg-accent">
                            <Package className="h-8 w-8 text-primary" />
                            <span className="text-sm font-medium">Tambah Produk</span>
                        </button>
                        <button className="flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors hover:bg-accent">
                            <Receipt className="h-8 w-8 text-primary" />
                            <span className="text-sm font-medium">Buat Transaksi</span>
                        </button>
                        <button className="flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors hover:bg-accent">
                            <TrendingUp className="h-8 w-8 text-primary" />
                            <span className="text-sm font-medium">Lihat Laporan</span>
                        </button>
                        <button className="flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors hover:bg-accent">
                            <DollarSign className="h-8 w-8 text-primary" />
                            <span className="text-sm font-medium">Update Stok</span>
                        </button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
