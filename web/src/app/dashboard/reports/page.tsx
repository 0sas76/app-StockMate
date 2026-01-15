'use client';

import { Download, TrendingUp, TrendingDown, DollarSign, Package, Receipt, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Simple bar chart component (you can replace with Recharts later)
function SimpleBarChart({ data }: { data: { label: string; value: number; color: string }[] }) {
    const maxValue = Math.max(...data.map((d) => d.value));

    return (
        <div className="space-y-3">
            {data.map((item, index) => (
                <div key={index} className="space-y-1">
                    <div className="flex justify-between text-sm">
                        <span>{item.label}</span>
                        <span className="font-medium">Rp {item.value.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted">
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

// Sample data
const weeklyData = [
    { label: 'Senin', value: 2500000, color: '#4ECDC4' },
    { label: 'Selasa', value: 3200000, color: '#4ECDC4' },
    { label: 'Rabu', value: 2800000, color: '#4ECDC4' },
    { label: 'Kamis', value: 3800000, color: '#4ECDC4' },
    { label: 'Jumat', value: 4200000, color: '#4ECDC4' },
    { label: 'Sabtu', value: 5100000, color: '#4ECDC4' },
    { label: 'Minggu', value: 4500000, color: '#4ECDC4' },
];

const topProducts = [
    { name: 'Indomie Goreng', sold: 245, revenue: 857500 },
    { name: 'Aqua 600ml', sold: 189, revenue: 567000 },
    { name: 'Rokok Gudang Garam', sold: 156, revenue: 3900000 },
    { name: 'Gula Pasir 1kg', sold: 98, revenue: 1470000 },
    { name: 'Minyak Goreng 2L', sold: 87, revenue: 3045000 },
];

const categoryData = [
    { label: 'Rokok', value: 8500000, color: '#6C757D' },
    { label: 'Makanan Instan', value: 5200000, color: '#FF6B35' },
    { label: 'Minuman', value: 4100000, color: '#4ECDC4' },
    { label: 'Bahan Pokok', value: 3800000, color: '#FFE66D' },
    { label: 'Snack', value: 2900000, color: '#95E1D3' },
];

export default function ReportsPage() {
    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Laporan</h1>
                    <p className="text-muted-foreground">
                        Analisis performa toko Anda
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Export PDF
                    </Button>
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Export Excel
                    </Button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Pendapatan Bulan Ini
                        </CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Rp 26.100.000</div>
                        <div className="flex items-center gap-1 text-xs text-green-600">
                            <TrendingUp className="h-3 w-3" />
                            <span>+12.5% dari bulan lalu</span>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Keuntungan Bersih
                        </CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">Rp 5.220.000</div>
                        <div className="flex items-center gap-1 text-xs text-green-600">
                            <TrendingUp className="h-3 w-3" />
                            <span>Margin 20%</span>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Transaksi
                        </CardTitle>
                        <Receipt className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">847</div>
                        <div className="flex items-center gap-1 text-xs text-green-600">
                            <TrendingUp className="h-3 w-3" />
                            <span>+8% dari bulan lalu</span>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Produk Terjual
                        </CardTitle>
                        <Package className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">2.456</div>
                        <div className="flex items-center gap-1 text-xs text-red-600">
                            <TrendingDown className="h-3 w-3" />
                            <span>-3% dari bulan lalu</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Tabs for different reports */}
            <Tabs defaultValue="sales" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="sales">Penjualan</TabsTrigger>
                    <TabsTrigger value="products">Produk</TabsTrigger>
                    <TabsTrigger value="categories">Kategori</TabsTrigger>
                </TabsList>

                <TabsContent value="sales" className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>Penjualan Minggu Ini</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <SimpleBarChart data={weeklyData} />
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle>Ringkasan</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Total Minggu Ini</span>
                                    <span className="font-bold">Rp 26.100.000</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Rata-rata per Hari</span>
                                    <span className="font-bold">Rp 3.728.571</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Hari Terbaik</span>
                                    <span className="font-bold">Sabtu (Rp 5.100.000)</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Total Transaksi</span>
                                    <span className="font-bold">234 transaksi</span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                <TabsContent value="products" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Produk Terlaris</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {topProducts.map((product, index) => (
                                    <div
                                        key={product.name}
                                        className="flex items-center justify-between rounded-lg border p-3"
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                                                {index + 1}
                                            </span>
                                            <div>
                                                <p className="font-medium">{product.name}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {product.sold} unit terjual
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold">
                                                Rp {product.revenue.toLocaleString('id-ID')}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="categories" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Penjualan per Kategori</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <SimpleBarChart data={categoryData} />
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
