'use client';

import { useState, useEffect } from 'react';
import { Plus, Search, Filter, MoreHorizontal, Edit, Trash2, Eye, RefreshCw } from 'lucide-react';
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
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { productsService, categoriesService, Product, Category } from '@/lib/firestore-services';
import { useToast } from '@/hooks/use-toast';

// Generate unique SKU
function generateSKU(existingProducts: Product[]): string {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    const sku = `SKU-${timestamp}${random}`;

    // Check if SKU already exists, regenerate if needed
    if (existingProducts.some(p => p.sku === sku)) {
        return generateSKU(existingProducts);
    }
    return sku;
}

// Generate unique Barcode (EAN-13 style)
function generateBarcode(existingProducts: Product[]): string {
    const timestamp = Date.now().toString();
    const random = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
    const barcode = `89${timestamp.slice(-9)}${random.slice(0, 2)}`;

    // Check if barcode already exists, regenerate if needed
    if (existingProducts.some(p => p.barcode === barcode)) {
        return generateBarcode(existingProducts);
    }
    return barcode;
}

// Format currency for display
function formatCurrency(value: number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(value);
}

// Format currency input value with Rp prefix
function formatCurrencyInput(value: string): string {
    // Remove all non-numeric characters except decimal point
    const numericValue = value.replace(/[^0-9.]/g, '');

    if (!numericValue) return 'Rp 0';

    // Parse the number
    const number = parseFloat(numericValue);
    if (isNaN(number)) return 'Rp 0';

    // Format with thousand separators
    return 'Rp ' + number.toLocaleString('id-ID', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    });
}

// Parse currency display value to number
function parseCurrencyInput(value: string): number {
    const numericValue = value.replace(/[^0-9.]/g, '');
    const parsed = parseFloat(numericValue);
    return isNaN(parsed) ? 0 : parsed;
}

function getStatusBadge(stock: number, minStock: number) {
    if (stock === 0) {
        return <Badge variant="destructive">Habis</Badge>;
    }
    if (stock <= minStock) {
        return <Badge variant="secondary" className="bg-amber-100 text-amber-700">Stok Menipis</Badge>;
    }
    return <Badge variant="default" className="bg-green-100 text-green-700">Tersedia</Badge>;
}

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        sku: '',
        barcode: '',
        category: '',
        costPrice: 0,
        sellingPrice: 0,
        stock: 0,
        minStock: 10,
    });

    // Currency display states
    const [costPriceDisplay, setCostPriceDisplay] = useState('Rp 0');
    const [sellingPriceDisplay, setSellingPriceDisplay] = useState('Rp 0');

    useEffect(() => {
        loadProducts();
        loadCategories();
    }, []);

    const loadProducts = async () => {
        try {
            setLoading(true);
            const data = await productsService.getAll();
            setProducts(data);
        } catch (error) {
            console.error('Error loading products:', error);
            toast({
                title: 'Error',
                description: 'Gagal memuat data produk',
                variant: 'destructive',
            });
        } finally {
            setLoading(false);
        }
    };

    const loadCategories = async () => {
        try {
            const data = await categoriesService.getAll();
            setCategories(data);
        } catch (error) {
            console.error('Error loading categories:', error);
        }
    };

    const handleSubmit = async () => {
        try {
            if (!formData.name || !formData.category) {
                toast({
                    title: 'Error',
                    description: 'Nama produk dan kategori wajib diisi',
                    variant: 'destructive',
                });
                return;
            }

            await productsService.add({
                ...formData,
                status: 'active',
            });

            toast({
                title: 'Berhasil',
                description: 'Produk berhasil ditambahkan',
            });

            setIsAddDialogOpen(false);
            resetForm();
            loadProducts();
        } catch (error) {
            console.error('Error adding product:', error);
            toast({
                title: 'Error',
                description: 'Gagal menambahkan produk',
                variant: 'destructive',
            });
        }
    };

    const handleEdit = async () => {
        try {
            if (!selectedProduct || !selectedProduct.id) return;

            await productsService.update(selectedProduct.id, formData);

            toast({
                title: 'Berhasil',
                description: 'Produk berhasil diperbarui',
            });

            setIsEditDialogOpen(false);
            setSelectedProduct(null);
            resetForm();
            loadProducts();
        } catch (error) {
            console.error('Error updating product:', error);
            toast({
                title: 'Error',
                description: 'Gagal memperbarui produk',
                variant: 'destructive',
            });
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Apakah Anda yakin ingin menghapus produk ini?')) return;

        try {
            await productsService.delete(id);
            toast({
                title: 'Berhasil',
                description: 'Produk berhasil dihapus',
            });
            loadProducts();
        } catch (error) {
            console.error('Error deleting product:', error);
            toast({
                title: 'Error',
                description: 'Gagal menghapus produk',
                variant: 'destructive',
            });
        }
    };

    const openEditDialog = (product: Product) => {
        setSelectedProduct(product);
        setFormData({
            name: product.name,
            sku: product.sku,
            barcode: product.barcode || '',
            category: product.category,
            costPrice: product.costPrice,
            sellingPrice: product.sellingPrice,
            stock: product.stock,
            minStock: product.minStock,
        });
        setCostPriceDisplay(formatCurrencyInput(product.costPrice.toString()));
        setSellingPriceDisplay(formatCurrencyInput(product.sellingPrice.toString()));
        setIsEditDialogOpen(true);
    };

    const regenerateSKU = () => {
        setFormData({ ...formData, sku: generateSKU(products) });
    };

    const regenerateBarcode = () => {
        setFormData({ ...formData, barcode: generateBarcode(products) });
    };

    const handleCostPriceChange = (value: string) => {
        const formatted = formatCurrencyInput(value);
        setCostPriceDisplay(formatted);
        setFormData({ ...formData, costPrice: parseCurrencyInput(formatted) });
    };

    const handleSellingPriceChange = (value: string) => {
        const formatted = formatCurrencyInput(value);
        setSellingPriceDisplay(formatted);
        setFormData({ ...formData, sellingPrice: parseCurrencyInput(formatted) });
    };

    const resetForm = () => {
        setFormData({
            name: '',
            sku: generateSKU(products),
            barcode: generateBarcode(products),
            category: '',
            costPrice: 0,
            sellingPrice: 0,
            stock: 0,
            minStock: 10,
        });
        setCostPriceDisplay('Rp 0');
        setSellingPriceDisplay('Rp 0');
    };

    const filteredProducts = products.filter(
        (product) =>
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.barcode?.includes(searchQuery)
    );

    const stats = {
        total: products.length,
        available: products.filter((p) => p.stock > p.minStock).length,
        lowStock: products.filter((p) => p.stock > 0 && p.stock <= p.minStock).length,
        outOfStock: products.filter((p) => p.stock === 0).length,
    };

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
                    <Button onClick={() => {
                        resetForm();
                        setIsAddDialogOpen(true);
                    }}>
                        <Plus className="mr-2 h-4 w-4" />
                        Tambah Produk
                    </Button>
                    <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle>Tambah Produk Baru</DialogTitle>
                            <DialogDescription>
                                Isi informasi produk di bawah ini. Klik simpan saat selesai.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Nama Produk *</Label>
                                <Input
                                    id="name"
                                    placeholder="Contoh: Indomie Goreng"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="category">Kategori *</Label>
                                <Select
                                    value={formData.category}
                                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pilih kategori" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map((cat) => (
                                            <SelectItem key={cat.id} value={cat.name}>
                                                {cat.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="sku">SKU</Label>
                                    <div className="flex gap-2">
                                        <Input
                                            id="sku"
                                            placeholder="SKU-001"
                                            value={formData.sku}
                                            onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                                            readOnly
                                            className="flex-1"
                                        />
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="icon"
                                            onClick={regenerateSKU}
                                            title="Generate ulang SKU"
                                        >
                                            <RefreshCw className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="barcode">Barcode</Label>
                                    <div className="flex gap-2">
                                        <Input
                                            id="barcode"
                                            placeholder="8996001010101"
                                            value={formData.barcode}
                                            onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                                            readOnly
                                            className="flex-1"
                                        />
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="icon"
                                            onClick={regenerateBarcode}
                                            title="Generate ulang Barcode"
                                        >
                                            <RefreshCw className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="costPrice">Harga Modal</Label>
                                    <Input
                                        id="costPrice"
                                        type="text"
                                        placeholder="Rp 0"
                                        value={costPriceDisplay}
                                        onChange={(e) => handleCostPriceChange(e.target.value)}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="sellingPrice">Harga Jual</Label>
                                    <Input
                                        id="sellingPrice"
                                        type="text"
                                        placeholder="Rp 0"
                                        value={sellingPriceDisplay}
                                        onChange={(e) => handleSellingPriceChange(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="stock">Stok Awal</Label>
                                    <Input
                                        id="stock"
                                        type="number"
                                        placeholder="0"
                                        value={formData.stock}
                                        onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="minStock">Stok Minimum</Label>
                                    <Input
                                        id="minStock"
                                        type="number"
                                        placeholder="10"
                                        value={formData.minStock}
                                        onChange={(e) => setFormData({ ...formData, minStock: parseInt(e.target.value) || 10 })}
                                    />
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => {
                                setIsAddDialogOpen(false);
                                resetForm();
                            }}>
                                Batal
                            </Button>
                            <Button onClick={handleSubmit}>
                                Simpan Produk
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* Edit Dialog */}
                <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                    <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle>Edit Produk</DialogTitle>
                            <DialogDescription>
                                Ubah informasi produk di bawah ini.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="edit-name">Nama Produk *</Label>
                                <Input
                                    id="edit-name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="edit-category">Kategori *</Label>
                                <Select
                                    value={formData.category}
                                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pilih kategori" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map((cat) => (
                                            <SelectItem key={cat.id} value={cat.name}>
                                                {cat.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="edit-sku">SKU</Label>
                                    <Input
                                        id="edit-sku"
                                        value={formData.sku}
                                        onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="edit-barcode">Barcode</Label>
                                    <Input
                                        id="edit-barcode"
                                        value={formData.barcode}
                                        onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="edit-costPrice">Harga Modal</Label>
                                    <Input
                                        id="edit-costPrice"
                                        type="text"
                                        value={costPriceDisplay}
                                        onChange={(e) => handleCostPriceChange(e.target.value)}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="edit-sellingPrice">Harga Jual</Label>
                                    <Input
                                        id="edit-sellingPrice"
                                        type="text"
                                        value={sellingPriceDisplay}
                                        onChange={(e) => handleSellingPriceChange(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="edit-stock">Stok</Label>
                                    <Input
                                        id="edit-stock"
                                        type="number"
                                        value={formData.stock}
                                        onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="edit-minStock">Stok Minimum</Label>
                                    <Input
                                        id="edit-minStock"
                                        type="number"
                                        value={formData.minStock}
                                        onChange={(e) => setFormData({ ...formData, minStock: parseInt(e.target.value) || 10 })}
                                    />
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => {
                                setIsEditDialogOpen(false);
                                setSelectedProduct(null);
                                resetForm();
                            }}>
                                Batal
                            </Button>
                            <Button onClick={handleEdit}>
                                Simpan Perubahan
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
                        <div className="text-2xl font-bold">{stats.total}</div>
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
                            {stats.available}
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
                            {stats.lowStock}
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
                            {stats.outOfStock}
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
                    {loading ? (
                        <div className="p-8 text-center text-muted-foreground">
                            Memuat data...
                        </div>
                    ) : filteredProducts.length === 0 ? (
                        <div className="p-8 text-center text-muted-foreground">
                            {searchQuery ? 'Produk tidak ditemukan' : 'Belum ada produk. Tambahkan produk pertama Anda!'}
                        </div>
                    ) : (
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
                                            {getStatusBadge(product.stock, product.minStock)}
                                        </TableCell>
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem onClick={() => openEditDialog(product)}>
                                                        <Edit className="mr-2 h-4 w-4" />
                                                        Edit
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem
                                                        className="text-destructive"
                                                        onClick={() => product.id && handleDelete(product.id)}
                                                    >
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
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
