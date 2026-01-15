'use client';

import { useState } from 'react';
import { Plus, Search, Filter, MoreHorizontal, Edit, Trash2, Eye } from 'lucide-react';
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
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

// Sample products data
const products = [
    {
        id: '1',
        name: 'Indomie Goreng Original',
        sku: 'INDOMIE-GRG-001',
        barcode: '8996001010101',
        category: 'Makanan Instan',
        costPrice: 2500,
        sellingPrice: 3500,
        stock: 150,
        minStock: 20,
        status: 'active',
    },
    {
        id: '2',
        name: 'Aqua 600ml',
        sku: 'AQUA-600-001',
        barcode: '8996001010102',
        category: 'Minuman',
        costPrice: 2000,
        sellingPrice: 3000,
        stock: 5,
        minStock: 30,
        status: 'low_stock',
    },
    {
        id: '3',
        name: 'Minyak Goreng Bimoli 2L',
        sku: 'BIMOLI-2L-001',
        barcode: '8996001010103',
        category: 'Bahan Pokok',
        costPrice: 28000,
        sellingPrice: 35000,
        stock: 8,
        minStock: 10,
        status: 'low_stock',
    },
    {
        id: '4',
        name: 'Gula Pasir 1kg',
        sku: 'GULA-1KG-001',
        barcode: '8996001010104',
        category: 'Bahan Pokok',
        costPrice: 12000,
        sellingPrice: 15000,
        stock: 45,
        minStock: 15,
        status: 'active',
    },
    {
        id: '5',
        name: 'Telur Ayam 1kg',
        sku: 'TELUR-1KG-001',
        barcode: '8996001010105',
        category: 'Bahan Pokok',
        costPrice: 25000,
        sellingPrice: 30000,
        stock: 0,
        minStock: 10,
        status: 'out_of_stock',
    },
];

function formatCurrency(value: number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(value);
}

function getStatusBadge(status: string, stock: number, minStock: number) {
    if (stock === 0) {
        return <Badge variant="destructive">Habis</Badge>;
    }
    if (stock <= minStock) {
        return <Badge variant="secondary" className="bg-amber-100 text-amber-700">Stok Menipis</Badge>;
    }
    return <Badge variant="default" className="bg-green-100 text-green-700">Tersedia</Badge>;
}

export default function ProductsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

    const filteredProducts = products.filter(
        (product) =>
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.barcode.includes(searchQuery)
    );

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Produk</h1>
                    <p className="text-muted-foreground">
                        Kelola semua produk di toko Anda
                    </p>
                </div>
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Tambah Produk
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle>Tambah Produk Baru</DialogTitle>
                            <DialogDescription>
                                Isi informasi produk di bawah ini. Klik simpan saat selesai.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Nama Produk</Label>
                                <Input id="name" placeholder="Contoh: Indomie Goreng" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="sku">SKU</Label>
                                    <Input id="sku" placeholder="AUTO-001" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="barcode">Barcode</Label>
                                    <Input id="barcode" placeholder="8996001010101" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="costPrice">Harga Modal</Label>
                                    <Input id="costPrice" type="number" placeholder="0" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="sellingPrice">Harga Jual</Label>
                                    <Input id="sellingPrice" type="number" placeholder="0" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="stock">Stok Awal</Label>
                                    <Input id="stock" type="number" placeholder="0" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="minStock">Stok Minimum</Label>
                                    <Input id="minStock" type="number" placeholder="10" />
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                                Batal
                            </Button>
                            <Button onClick={() => setIsAddDialogOpen(false)}>
                                Simpan Produk
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Produk
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{products.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Tersedia
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                            {products.filter((p) => p.stock > p.minStock).length}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Stok Menipis
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-amber-600">
                            {products.filter((p) => p.stock > 0 && p.stock <= p.minStock).length}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Habis
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">
                            {products.filter((p) => p.stock === 0).length}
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
                        placeholder="Cari nama, SKU, atau barcode..."
                        className="pl-10"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                </Button>
            </div>

            {/* Products Table */}
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Produk</TableHead>
                                <TableHead>Kategori</TableHead>
                                <TableHead className="text-right">Harga Modal</TableHead>
                                <TableHead className="text-right">Harga Jual</TableHead>
                                <TableHead className="text-center">Stok</TableHead>
                                <TableHead className="text-center">Status</TableHead>
                                <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredProducts.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell>
                                        <div>
                                            <p className="font-medium">{product.name}</p>
                                            <p className="text-xs text-muted-foreground">
                                                SKU: {product.sku}
                                            </p>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{product.category}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {formatCurrency(product.costPrice)}
                                    </TableCell>
                                    <TableCell className="text-right font-medium">
                                        {formatCurrency(product.sellingPrice)}
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <span
                                            className={
                                                product.stock === 0
                                                    ? 'text-red-600 font-bold'
                                                    : product.stock <= product.minStock
                                                        ? 'text-amber-600 font-bold'
                                                        : ''
                                            }
                                        >
                                            {product.stock}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        {getStatusBadge(product.status, product.stock, product.minStock)}
                                    </TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem>
                                                    <Eye className="mr-2 h-4 w-4" />
                                                    Lihat Detail
                                                </DropdownMenuItem>
                                                <DropdownMenuItem>
                                                    <Edit className="mr-2 h-4 w-4" />
                                                    Edit
                                                </DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive">
                                                    <Trash2 className="mr-2 h-4 w-4" />
                                                    Hapus
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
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
