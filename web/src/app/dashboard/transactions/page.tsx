'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, Download, Eye, Calendar, Plus, Trash2, ShoppingCart } from 'lucide-react';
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
    DialogFooter,
    DialogDescription,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { transactionsService, productsService, Transaction, Product, TransactionItem } from '@/lib/firestore-services';
import { useToast } from '@/hooks/use-toast';
import { Timestamp } from 'firebase/firestore';

function formatCurrency(value: number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(value);
}

function getPaymentBadge(method: string) {
    const badges = {
        cash: <Badge variant="secondary">Tunai</Badge>,
        card: <Badge variant="outline" className="bg-blue-100 text-blue-700">Kartu</Badge>,
        qris: <Badge variant="outline" className="bg-purple-100 text-purple-700">QRIS</Badge>,
    };
    return badges[method as keyof typeof badges] || <Badge>{method}</Badge>;
}

function getStatusBadge(status: string) {
    const badges = {
        completed: <Badge variant="default" className="bg-green-100 text-green-700">Selesai</Badge>,
        pending: <Badge variant="secondary">Pending</Badge>,
        cancelled: <Badge variant="destructive">Batal</Badge>,
        refunded: <Badge variant="outline" className="bg-yellow-100 text-yellow-700">Refund</Badge>,
    };
    return badges[status as keyof typeof badges] || <Badge>{status}</Badge>;
}

export default function TransactionsPage() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [isPOSOpen, setIsPOSOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    // POS State
    const [cart, setCart] = useState<TransactionItem[]>([]);
    const [selectedProductId, setSelectedProductId] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [customerName, setCustomerName] = useState('Walk-in Customer');
    const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'qris'>('cash');
    const [paymentAmount, setPaymentAmount] = useState(0);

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
            setTransactions(txData.sort((a, b) => b.date.toMillis() - a.date.toMillis()));
            setProducts(prodData);
        } catch (error) {
            console.error('Error loading data:', error);
            toast({
                title: 'Error',
                description: 'Gagal memuat data',
                variant: 'destructive',
            });
        } finally {
            setLoading(false);
        }
    };

    const addToCart = () => {
        if (!selectedProductId) {
            toast({
                title: 'Error',
                description: 'Pilih produk terlebih dahulu',
                variant: 'destructive',
            });
            return;
        }

        const product = products.find(p => p.id === selectedProductId);
        if (!product) return;

        if (product.stock < quantity) {
            toast({
                title: 'Stok Tidak Cukup',
                description: `Stok tersedia: ${product.stock}`,
                variant: 'destructive',
            });
            return;
        }

        const existingItemIndex = cart.findIndex(item => item.productId === selectedProductId);

        if (existingItemIndex >= 0) {
            const newCart = [...cart];
            newCart[existingItemIndex].quantity += quantity;
            newCart[existingItemIndex].subtotal = newCart[existingItemIndex].quantity * newCart[existingItemIndex].price;
            setCart(newCart);
        } else {
            setCart([...cart, {
                productId: product.id!,
                productName: product.name,
                quantity,
                price: product.sellingPrice,
                subtotal: quantity * product.sellingPrice
            }]);
        }

        setSelectedProductId('');
        setQuantity(1);
    };

    const removeFromCart = (productId: string) => {
        setCart(cart.filter(item => item.productId !== productId));
    };

    const calculateTotals = () => {
        const subtotal = cart.reduce((sum, item) => sum + item.subtotal, 0);
        const tax = subtotal * 0.1; // 10% tax
        const total = subtotal + tax;
        return { subtotal, tax, total };
    };

    const processSale = async () => {
        if (cart.length === 0) {
            toast({
                title: 'Keranjang Kosong',
                description: 'Tambahkan produk ke keranjang terlebih dahulu',
                variant: 'destructive',
            });
            return;
        }

        const { subtotal, tax, total } = calculateTotals();

        if (paymentMethod === 'cash' && paymentAmount < total) {
            toast({
                title: 'Pembayaran Kurang',
                description: 'Jumlah pembayaran kurang dari total',
                variant: 'destructive',
            });
            return;
        }

        try {
            await transactionsService.add({
                date: Timestamp.now(),
                customerName,
                cashierName: 'Admin', // You can get from auth context
                items: cart,
                subtotal,
                tax,
                discount: 0,
                total,
                paymentMethod,
                paymentAmount: paymentMethod === 'cash' ? paymentAmount : total,
                change: paymentMethod === 'cash' ? paymentAmount - total : 0,
                status: 'completed',
            });

            toast({
                title: 'Transaksi Berhasil',
                description: 'Transaksi telah disimpan',
            });

            // Reset form
            setCart([]);
            setCustomerName('Walk-in Customer');
            setPaymentMethod('cash');
            setPaymentAmount(0);
            setIsPOSOpen(false);
            loadData();
        } catch (error) {
            console.error('Error processing sale:', error);
            toast({
                title: 'Error',
                description: 'Gagal memproses transaksi',
                variant: 'destructive',
            });
        }
    };

    const viewDetail = (transaction: Transaction) => {
        setSelectedTransaction(transaction);
        setIsDetailOpen(true);
    };

    const filteredTransactions = transactions.filter(
        (tx) =>
            tx.transactionNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tx.customerName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tx.cashierName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const stats = {
        total: transactions.length,
        today: transactions.filter(t => {
            const today = new Date();
            const txDate = t.date.toDate();
            return txDate.toDateString() === today.toDateString();
        }).length,
        revenue: transactions
            .filter(t => t.status === 'completed')
            .reduce((sum, t) => sum + t.total, 0),
    };

    const { subtotal, tax, total } = calculateTotals();

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Transaksi</h1>
                    <p className="text-muted-foreground">
                        Kelola semua transaksi penjualan
                    </p>
                </div>
                <Button onClick={() => setIsPOSOpen(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Transaksi Baru
                </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Transaksi
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.total}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Transaksi Hari Ini
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">{stats.today}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Pendapatan
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                            {formatCurrency(stats.revenue)}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Search */}
            <div className="flex flex-col gap-4 md:flex-row">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Cari nomor transaksi, customer, atau kasir..."
                        className="pl-10"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                </Button>
                <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                </Button>
            </div>

            {/* Transactions Table */}
            <Card>
                <CardContent className="p-0">
                    {loading ? (
                        <div className="p-8 text-center text-muted-foreground">
                            Memuat data...
                        </div>
                    ) : filteredTransactions.length === 0 ? (
                        <div className="p-8 text-center text-muted-foreground">
                            {searchQuery ? 'Transaksi tidak ditemukan' : 'Belum ada transaksi'}
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>No. Transaksi</TableHead>
                                    <TableHead>Tanggal</TableHead>
                                    <TableHead>Customer</TableHead>
                                    <TableHead>Kasir</TableHead>
                                    <TableHead className="text-right">Total</TableHead>
                                    <TableHead>Pembayaran</TableHead>
                                    <TableHead className="text-center">Status</TableHead>
                                    <TableHead className="w-[50px]"></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredTransactions.map((transaction) => (
                                    <TableRow key={transaction.id}>
                                        <TableCell className="font-medium">
                                            {transaction.transactionNumber}
                                        </TableCell>
                                        <TableCell>
                                            {transaction.date.toDate().toLocaleString('id-ID')}
                                        </TableCell>
                                        <TableCell>{transaction.customerName || '-'}</TableCell>
                                        <TableCell>{transaction.cashierName}</TableCell>
                                        <TableCell className="text-right font-medium">
                                            {formatCurrency(transaction.total)}
                                        </TableCell>
                                        <TableCell>{getPaymentBadge(transaction.paymentMethod)}</TableCell>
                                        <TableCell className="text-center">
                                            {getStatusBadge(transaction.status)}
                                        </TableCell>
                                        <TableCell>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => viewDetail(transaction)}
                                            >
                                                <Eye className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>

            {/* POS Dialog */}
            <Dialog open={isPOSOpen} onOpenChange={setIsPOSOpen}>
                <DialogContent className="sm:max-w-[700px]">
                    <DialogHeader>
                        <DialogTitle>Transaksi Baru (POS)</DialogTitle>
                        <DialogDescription>
                            Buat transaksi penjualan baru
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        {/* Customer Name */}
                        <div className="grid gap-2">
                            <Label>Nama Customer</Label>
                            <Input
                                value={customerName}
                                onChange={(e) => setCustomerName(e.target.value)}
                                placeholder="Walk-in Customer"
                            />
                        </div>

                        {/* Add Product */}
                        <div className="grid grid-cols-3 gap-2">
                            <div className="col-span-2">
                                <Label>Pilih Produk</Label>
                                <Select value={selectedProductId} onValueChange={setSelectedProductId}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pilih produk" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {products.filter(p => p.stock > 0).map((product) => (
                                            <SelectItem key={product.id} value={product.id!}>
                                                {product.name} - {formatCurrency(product.sellingPrice)} (Stok: {product.stock})
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label>Qty</Label>
                                <div className="flex gap-2">
                                    <Input
                                        type="number"
                                        min="1"
                                        value={quantity}
                                        onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                                    />
                                    <Button onClick={addToCart}>
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Cart */}
                        <div className="border rounded-lg p-4 max-h-60 overflow-y-auto">
                            {cart.length === 0 ? (
                                <div className="text-center text-muted-foreground py-4">
                                    <ShoppingCart className="h-8 w-8 mx-auto mb-2 opacity-50" />
                                    Keranjang kosong
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    {cart.map((item) => (
                                        <div key={item.productId} className="flex justify-between items-center p-2 bg-muted rounded">
                                            <div>
                                                <p className="font-medium">{item.productName}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {item.quantity} x {formatCurrency(item.price)}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-bold">{formatCurrency(item.subtotal)}</span>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => removeFromCart(item.productId)}
                                                >
                                                    <Trash2 className="h-4 w-4 text-destructive" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Totals */}
                        <div className="space-y-2 border-t pt-4">
                            <div className="flex justify-between">
                                <span>Subtotal:</span>
                                <span className="font-medium">{formatCurrency(subtotal)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Pajak (10%):</span>
                                <span className="font-medium">{formatCurrency(tax)}</span>
                            </div>
                            <div className="flex justify-between text-lg font-bold">
                                <span>Total:</span>
                                <span>{formatCurrency(total)}</span>
                            </div>
                        </div>

                        {/* Payment */}
                        <div className="grid gap-4 border-t pt-4">
                            <div className="grid gap-2">
                                <Label>Metode Pembayaran</Label>
                                <Select value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as any)}>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="cash">Tunai</SelectItem>
                                        <SelectItem value="card">Kartu</SelectItem>
                                        <SelectItem value="qris">QRIS</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            {paymentMethod === 'cash' && (
                                <div className="grid gap-2">
                                    <Label>Jumlah Bayar</Label>
                                    <Input
                                        type="number"
                                        value={paymentAmount}
                                        onChange={(e) => setPaymentAmount(parseFloat(e.target.value) || 0)}
                                        placeholder="0"
                                    />
                                    {paymentAmount > 0 && (
                                        <p className="text-sm">
                                            Kembalian: <span className="font-bold">{formatCurrency(paymentAmount - total)}</span>
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsPOSOpen(false)}>
                            Batal
                        </Button>
                        <Button onClick={processSale} disabled={cart.length === 0}>
                            Proses Transaksi
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Detail Dialog */}
            <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
                <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                        <DialogTitle>Detail Transaksi</DialogTitle>
                    </DialogHeader>
                    {selectedTransaction && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-muted-foreground">No. Transaksi</p>
                                    <p className="font-medium">{selectedTransaction.transactionNumber}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Tanggal</p>
                                    <p className="font-medium">
                                        {selectedTransaction.date.toDate().toLocaleString('id-ID')}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Customer</p>
                                    <p className="font-medium">{selectedTransaction.customerName || '-'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Kasir</p>
                                    <p className="font-medium">{selectedTransaction.cashierName}</p>
                                </div>
                            </div>

                            <div className="border-t pt-4">
                                <p className="font-medium mb-2">Items:</p>
                                <div className="space-y-2">
                                    {selectedTransaction.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between text-sm">
                                            <span>
                                                {item.productName} x {item.quantity}
                                            </span>
                                            <span className="font-medium">{formatCurrency(item.subtotal)}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="border-t pt-4 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span>Subtotal:</span>
                                    <span>{formatCurrency(selectedTransaction.subtotal)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span>Pajak:</span>
                                    <span>{formatCurrency(selectedTransaction.tax)}</span>
                                </div>
                                <div className="flex justify-between font-bold">
                                    <span>Total:</span>
                                    <span>{formatCurrency(selectedTransaction.total)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span>Pembayaran:</span>
                                    <span>{getPaymentBadge(selectedTransaction.paymentMethod)}</span>
                                </div>
                                {selectedTransaction.paymentMethod === 'cash' && (
                                    <div className="flex justify-between text-sm">
                                        <span>Kembalian:</span>
                                        <span>{formatCurrency(selectedTransaction.change)}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
