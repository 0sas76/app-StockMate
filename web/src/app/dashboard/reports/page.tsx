'use client';

import { useState, useEffect } from 'react';
import { Download, TrendingUp, TrendingDown, DollarSign, Package, Receipt, Users, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { transactionsService, productsService, Transaction, Product } from '@/lib/firestore-services';
import { useToast } from '@/hooks/use-toast';

function formatCurrency(value: number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(value);
}

// Simple bar chart component
function SimpleBarChart({ data }: { data: { label: string; value: number; color: string }[] }) {
    const maxValue = Math.max(...data.map((d) => d.value));

    return (
        <div className="space-y-4">
            {data.map((item, index) => (
                <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="font-medium">{item.label}</span>
                        <span className="text-muted-foreground">{formatCurrency(item.value)}</span>
                    </div>
                    <div className="h-8 w-full rounded-full bg-muted overflow-hidden">
                        <div
                            className="h-full rounded-full transition-all"
                            style={{
                                width: `${(item.value / maxValue) * 100}%`,
                                backgroundColor: item.color,
                            }}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}

export default function ReportsPage() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            const [txData, prodData] = await Promise.all([
                transactionsService.getAll(),
                productsService.getAll()
            ]);
            setTransactions(txData);
            setProducts(prodData);
        } catch (error) {
            console.error('Error loading data:', error);
            toast({
                title: 'Error',
                description: 'Gagal memuat data laporan',
                variant: 'destructive',
            });
        } finally {
            setLoading(false);
        }
    };

    // Calculate statistics
    const completedTransactions = transactions.filter(t => t.status === 'completed');

    const totalRevenue = completedTransactions.reduce((sum, t) => sum + t.total, 0);
    const totalProfit = completedTransactions.reduce((sum, t) => {
        const profit = t.items.reduce((itemSum, item) => {
            const product = products.find(p => p.id === item.productId);
            if (!product) return itemSum;
            return itemSum + ((item.price - product.costPrice) * item.quantity);
        }, 0);
        return sum + profit;
    }, 0);

    const totalTransactions = completedTransactions.length;
    const averageTransaction = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;

    // Today's stats
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayTransactions = completedTransactions.filter(t => {
        const txDate = t.date.toDate();
        return txDate >= today;
    });
    const todayRevenue = todayTransactions.reduce((sum, t) => sum + t.total, 0);

    // This week's stats
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay());
    const weekTransactions = completedTransactions.filter(t => {
        const txDate = t.date.toDate();
        return txDate >= weekStart;
    });
    const weekRevenue = weekTransactions.reduce((sum, t) => sum + t.total, 0);

    // Weekly data (last 7 days)
    const weeklyData = [];
    const daysOfWeek = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        date.setHours(0, 0, 0, 0);

        const nextDay = new Date(date);
        nextDay.setDate(nextDay.getDate() + 1);

        const dayTransactions = completedTransactions.filter(t => {
            const txDate = t.date.toDate();
            return txDate >= date && txDate < nextDay;
        });

        const dayRevenue = dayTransactions.reduce((sum, t) => sum + t.total, 0);

        weeklyData.push({
            label: daysOfWeek[date.getDay()],
            value: dayRevenue,
            color: '#4ECDC4'
        });
    }

    // Category sales data
    const categoryData: { [key: string]: number } = {};
    completedTransactions.forEach(t => {
        t.items.forEach(item => {
            const product = products.find(p => p.id === item.productId);
            if (product) {
                categoryData[product.category] = (categoryData[product.category] || 0) + item.subtotal;
            }
        });
    });

    const categorySalesData = Object.entries(categoryData)
        .map(([label, value], index) => ({
            label,
            value,
            color: ['#FF6B35', '#4ECDC4', '#FFE66D', '#95E1D3', '#6C757D'][index % 5]
        }))
        .sort((a, b) => b.value - a.value);

    // Top products
    const productSales: { [key: string]: { name: string; quantity: number; revenue: number } } = {};
    completedTransactions.forEach(t => {
        t.items.forEach(item => {
            if (!productSales[item.productId]) {
                productSales[item.productId] = {
                    name: item.productName,
                    quantity: 0,
                    revenue: 0
                };
            }
            productSales[item.productId].quantity += item.quantity;
            productSales[item.productId].revenue += item.subtotal;
        });
    });

    const topProducts = Object.values(productSales)
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 10);

    // Stock alerts
    const lowStockProducts = products.filter(p => p.stock > 0 && p.stock <= p.minStock);
    const outOfStockProducts = products.filter(p => p.stock === 0);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <p className="text-muted-foreground">Memuat laporan...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Laporan</h1>
                    <p className="text-muted-foreground">
                        Analisis penjualan dan performa toko
                    </p>
                </div>
                <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export Laporan
                </Button>
            </div>

            {/* Key Metrics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Pendapatan
                        </CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{formatCurrency(totalRevenue)}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Dari {totalTransactions} transaksi
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Laba Kotor
                        </CardTitle>
                        <TrendingUp className="h-4 w-4 text-green-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                            {formatCurrency(totalProfit)}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {((totalProfit / totalRevenue) * 100).toFixed(1)}% margin
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Rata-rata Transaksi
                        </CardTitle>
                        <Receipt className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{formatCurrency(averageTransaction)}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Per transaksi
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Pendapatan Hari Ini
                        </CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{formatCurrency(todayRevenue)}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {todayTransactions.length} transaksi
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="sales" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="sales">Penjualan</TabsTrigger>
                    <TabsTrigger value="products">Produk</TabsTrigger>
                    <TabsTrigger value="stock">Stok</TabsTrigger>
                </TabsList>

                {/* Sales Tab */}
                <TabsContent value="sales" className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Penjualan 7 Hari Terakhir</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <SimpleBarChart data={weeklyData} />
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Penjualan per Kategori</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <SimpleBarChart data={categorySalesData} />
                            </CardContent>
                        </Card>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Ringkasan Periode</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4 md:grid-cols-3">
                                <div className="space-y-2">
                                    <p className="text-sm text-muted-foreground">Hari Ini</p>
                                    <p className="text-2xl font-bold">{formatCurrency(todayRevenue)}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {todayTransactions.length} transaksi
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-sm text-muted-foreground">Minggu Ini</p>
                                    <p className="text-2xl font-bold">{formatCurrency(weekRevenue)}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {weekTransactions.length} transaksi
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-sm text-muted-foreground">Total</p>
                                    <p className="text-2xl font-bold">{formatCurrency(totalRevenue)}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {totalTransactions} transaksi
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Products Tab */}
                <TabsContent value="products" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Top 10 Produk Terlaris</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {topProducts.map((product, index) => (
                                    <div key={index} className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                                                {index + 1}
                                            </div>
                                            <div>
                                                <p className="font-medium">{product.name}</p>
                                                <p className="text-xs text-muted-foreground">
                                                    {product.quantity} terjual
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold">{formatCurrency(product.revenue)}</p>
                                        </div>
                                    </div>
                                ))}
                                {topProducts.length === 0 && (
                                    <p className="text-center text-muted-foreground py-8">
                                        Belum ada data penjualan produk
                                    </p>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Stock Tab */}
                <TabsContent value="stock" className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base flex items-center gap-2">
                                    <TrendingDown className="h-4 w-4 text-amber-600" />
                                    Stok Menipis ({lowStockProducts.length})
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {lowStockProducts.slice(0, 10).map((product) => (
                                        <div key={product.id} className="flex items-center justify-between">
                                            <div>
                                                <p className="font-medium">{product.name}</p>
                                                <p className="text-xs text-muted-foreground">
                                                    Min: {product.minStock}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-amber-600">
                                                    {product.stock}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                    {lowStockProducts.length === 0 && (
                                        <p className="text-center text-muted-foreground py-8">
                                            Tidak ada produk dengan stok menipis
                                        </p>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base flex items-center gap-2">
                                    <Package className="h-4 w-4 text-red-600" />
                                    Stok Habis ({outOfStockProducts.length})
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {outOfStockProducts.slice(0, 10).map((product) => (
                                        <div key={product.id} className="flex items-center justify-between">
                                            <div>
                                                <p className="font-medium">{product.name}</p>
                                                <p className="text-xs text-muted-foreground">
                                                    {product.category}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-red-600">
                                                    Habis
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                    {outOfStockProducts.length === 0 && (
                                        <p className="text-center text-muted-foreground py-8">
                                            Tidak ada produk yang habis
                                        </p>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Ringkasan Inventaris</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4 md:grid-cols-4">
                                <div className="space-y-2">
                                    <p className="text-sm text-muted-foreground">Total Produk</p>
                                    <p className="text-2xl font-bold">{products.length}</p>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-sm text-muted-foreground">Stok Tersedia</p>
                                    <p className="text-2xl font-bold text-green-600">
                                        {products.filter(p => p.stock > p.minStock).length}
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-sm text-muted-foreground">Stok Menipis</p>
                                    <p className="text-2xl font-bold text-amber-600">
                                        {lowStockProducts.length}
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-sm text-muted-foreground">Habis</p>
                                    <p className="text-2xl font-bold text-red-600">
                                        {outOfStockProducts.length}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
