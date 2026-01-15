'use client';

import { useState } from 'react';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Label } from '@/components/ui/label';

// Sample categories data
const categories = [
    { id: '1', name: 'Makanan Instan', icon: '🍜', color: '#FF6B35', productCount: 45, isActive: true },
    { id: '2', name: 'Minuman', icon: '🥤', color: '#4ECDC4', productCount: 32, isActive: true },
    { id: '3', name: 'Bahan Pokok', icon: '🍚', color: '#FFE66D', productCount: 28, isActive: true },
    { id: '4', name: 'Snack', icon: '🍿', color: '#95E1D3', productCount: 56, isActive: true },
    { id: '5', name: 'Rokok', icon: '🚬', color: '#6C757D', productCount: 24, isActive: true },
    { id: '6', name: 'Peralatan Mandi', icon: '🧴', color: '#A8E6CF', productCount: 18, isActive: true },
    { id: '7', name: 'Bumbu Dapur', icon: '🧂', color: '#FFEAA7', productCount: 22, isActive: true },
    { id: '8', name: 'Frozen Food', icon: '🧊', color: '#74B9FF', productCount: 15, isActive: false },
];

export default function CategoriesPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

    const filteredCategories = categories.filter((cat) =>
        cat.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Kategori</h1>
                    <p className="text-muted-foreground">
                        Kelola kategori produk untuk organisasi yang lebih baik
                    </p>
                </div>
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Tambah Kategori
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Tambah Kategori Baru</DialogTitle>
                            <DialogDescription>
                                Buat kategori baru untuk mengelompokkan produk.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="catName">Nama Kategori</Label>
                                <Input id="catName" placeholder="Contoh: Makanan Ringan" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="catIcon">Emoji Icon</Label>
                                <Input id="catIcon" placeholder="🍿" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="catColor">Warna (HEX)</Label>
                                <Input id="catColor" placeholder="#FF6B35" />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                                Batal
                            </Button>
                            <Button onClick={() => setIsAddDialogOpen(false)}>Simpan</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Search */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder="Cari kategori..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Categories Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredCategories.map((category) => (
                    <Card
                        key={category.id}
                        className={`relative overflow-hidden transition-shadow hover:shadow-md ${!category.isActive ? 'opacity-60' : ''
                            }`}
                    >
                        <div
                            className="absolute left-0 top-0 h-full w-1"
                            style={{ backgroundColor: category.color }}
                        />
                        <CardHeader className="flex flex-row items-start justify-between pb-2">
                            <div className="flex items-center gap-3">
                                <span className="text-2xl">{category.icon}</span>
                                <div>
                                    <CardTitle className="text-base">{category.name}</CardTitle>
                                    {!category.isActive && (
                                        <Badge variant="secondary" className="mt-1">
                                            Nonaktif
                                        </Badge>
                                    )}
                                </div>
                            </div>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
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
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Package className="h-4 w-4" />
                                <span>{category.productCount} produk</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
