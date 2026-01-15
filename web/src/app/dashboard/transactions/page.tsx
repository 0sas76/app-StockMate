'use client';

import { useState } from 'react';
import { Search, Filter, Download, Eye, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';

// Sample transactions data
const transactions = [
    {
        id: 'TRX-20240115-001',
        date: '2024-01-15 10:30',
        customer: 'Walk-in Customer',
        cashier: 'Ani Wulandari',
        items: [
            { name: 'Indomie Goreng', qty: 5, price: 3500 },
            { name: 'Aqua 600ml', qty: 2, price: 3000 },
        ],
        subtotal: 23500,
        tax: 2350,
        total: 25850,
        paymentMethod: 'cash',
        status: 'completed',
    },
    {
        id: 'TRX-20240115-002',
        date: '2024-01-15 11:15',
        customer: 'Ibu Sarah',
        cashier: 'Budi Santoso',
        items: [
            { name: 'Gula Pasir 1kg', qty: 2, price: 15000 },
            { name: 'Minyak Goreng 2L', qty: 1, price: 35000 },
        ],
        subtotal: 65000,
        tax: 6500,
        total: 71500,
        paymentMethod: 'qris',
        status: 'completed',
    },
    {
        id: 'TRX-20240115-003',
        date: '2024-01-15 12:00',
        customer: 'Pak Ahmad',
        cashier: 'Ani Wulandari',
        items: [
            { name: 'Rokok Gudang Garam', qty: 3, price: 25000 },
        ],
        subtotal: 75000,
        tax: 7500,
        total: 82500,
        paymentMethod: 'cash',
        status: 'completed',
    },
    {
        id: 'TRX-20240115-004',
        date: '2024-01-15 14:30',
        customer: 'Walk-in Customer',
        cashier: 'Budi Santoso',
        items: [
            { name: 'Snack Chitato', qty: 4, price: 12000 },
            { name: 'Coca Cola 390ml', qty: 4, price: 8000 },
        ],
        subtotal: 80000,
        tax: 8000,
        total: 88000,
        paymentMethod: 'card',
        status: 'refunded',
    },
];

function formatCurrency(value: number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(value);
}

function getPaymentBadge(method: string) {
    const styles: Record<string, string> = {
        cash: 'bg-green-100 text-green-700',
        qris: 'bg-purple-100 text-purple-700',
        card: 'bg-blue-100 text-blue-700',
        transfer: 'bg-cyan-100 text-cyan-700',
    };
    return (
        <Badge variant="secondary" className={styles[method] || ''}>
            {method.toUpperCase()}
        </Badge>
    );
}

function getStatusBadge(status: string) {
    if (status === 'completed') {
        return <Badge className="bg-green-100 text-green-700">Selesai</Badge>;
    }
    if (status === 'refunded') {
        return <Badge variant="destructive">Refund</Badge>;
    }
    return <Badge variant="secondary">Pending</Badge>;
}

export default function TransactionsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTransaction, setSelectedTransaction] = useState<typeof transactions[0] | null>(null);

    const filteredTransactions = transactions.filter(
        (trx) =>
            trx.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            trx.customer.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Calculate totals
    const todayTotal = transactions
        .filter((t) => t.status === 'completed')
        .reduce((sum, t) => sum + t.total, 0);

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Transaksi</h1>
                    <p className="text-muted-foreground">
                        Riwayat semua transaksi penjualan
                    </p>
                </div>
                <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                </Button>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Transaksi Hari Ini
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{transactions.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Penjualan
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                            {formatCurrency(todayTotal)}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Selesai
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {transactions.filter((t) => t.status === 'completed').length}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Refund
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">
                            {transactions.filter((t) => t.status === 'refunded').length}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col gap-4 md:flex-row">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Cari nomor transaksi atau pelanggan..."
                        className="pl-10"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <Button variant="outline">
                    <Calendar className="mr-2 h-4 w-4" />
                    Pilih Tanggal
                </Button>
                <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                </Button>
            </div>

            {/* Transactions Table */}
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>No. Transaksi</TableHead>
                                <TableHead>Waktu</TableHead>
                                <TableHead>Pelanggan</TableHead>
                                <TableHead>Kasir</TableHead>
                                <TableHead className="text-right">Total</TableHead>
                                <TableHead className="text-center">Pembayaran</TableHead>
                                <TableHead className="text-center">Status</TableHead>
                                <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredTransactions.map((trx) => (
                                <TableRow key={trx.id}>
                                    <TableCell className="font-medium">{trx.id}</TableCell>
                                    <TableCell className="text-muted-foreground">
                                        {trx.date}
                                    </TableCell>
                                    <TableCell>{trx.customer}</TableCell>
                                    <TableCell>{trx.cashier}</TableCell>
                                    <TableCell className="text-right font-medium">
                                        {formatCurrency(trx.total)}
                                    </TableCell>
                                    <TableCell className="text-center">
                                        {getPaymentBadge(trx.paymentMethod)}
                                    </TableCell>
                                    <TableCell className="text-center">
                                        {getStatusBadge(trx.status)}
                                    </TableCell>
                                    <TableCell>
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => setSelectedTransaction(trx)}
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Button>
                                            </DialogTrigger>
                                            <DialogContent>
                                                <DialogHeader>
                                                    <DialogTitle>Detail Transaksi</DialogTitle>
                                                </DialogHeader>
                                                <div className="space-y-4">
                                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                                        <div>
                                                            <p className="text-muted-foreground">No. Transaksi</p>
                                                            <p className="font-medium">{trx.id}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-muted-foreground">Waktu</p>
                                                            <p className="font-medium">{trx.date}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-muted-foreground">Pelanggan</p>
                                                            <p className="font-medium">{trx.customer}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-muted-foreground">Kasir</p>
                                                            <p className="font-medium">{trx.cashier}</p>
                                                        </div>
                                                    </div>
                                                    <div className="border-t pt-4">
                                                        <p className="mb-2 font-medium">Item Pembelian</p>
                                                        {trx.items.map((item, idx) => (
                                                            <div key={idx} className="flex justify-between text-sm">
                                                                <span>
                                                                    {item.name} x{item.qty}
                                                                </span>
                                                                <span>{formatCurrency(item.qty * item.price)}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    <div className="border-t pt-4 space-y-1">
                                                        <div className="flex justify-between text-sm">
                                                            <span>Subtotal</span>
                                                            <span>{formatCurrency(trx.subtotal)}</span>
                                                        </div>
                                                        <div className="flex justify-between text-sm">
                                                            <span>Pajak (10%)</span>
                                                            <span>{formatCurrency(trx.tax)}</span>
                                                        </div>
                                                        <div className="flex justify-between font-bold">
                                                            <span>Total</span>
                                                            <span>{formatCurrency(trx.total)}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </DialogContent>
                                        </Dialog>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
