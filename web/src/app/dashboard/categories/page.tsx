'use client';

import { useState, useEffect } from 'react';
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
} from '@/components/ui/dialog';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Label } from '@/components/ui/label';
import { categoriesService, productsService, Category } from '@/lib/firestore-services';
import { useToast } from '@/hooks/use-toast';

const defaultEmojis = ['🍜', '🥤', '🍚', '🍿', '🧴', '🧂', '🧊', '🥛'];
const defaultColors = ['#FF6B35', '#4ECDC4', '#FFE66D', '#95E1D3', '#6C757D', '#A8E6CF', '#FFEAA7', '#74B9FF'];

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    const [formData, setFormData] = useState({
        name: '',
        icon: '🍜',
        color: '#FF6B35',
    });

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        try {
            setLoading(true);
            const data = await categoriesService.getAll();

            // Get product counts for each category
            const categoriesWithCount = await Promise.all(
                data.map(async (cat) => {
                    const products = await productsService.getByCategory(cat.name);
                    return { ...cat, productCount: products.length };
                })
            );

            setCategories(categoriesWithCount);
        } catch (error) {
            console.error('Error loading categories:', error);
            toast({
                title: 'Error',
                description: 'Gagal memuat data kategori',
                variant: 'destructive',
            });
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async () => {
        try {
            if (!formData.name) {
                toast({
                    title: 'Error',
                    description: 'Nama kategori wajib diisi',
                    variant: 'destructive',
                });
                return;
            }

            await categoriesService.add(formData);

            toast({
                title: 'Berhasil',
                description: 'Kategori berhasil ditambahkan',
            });

            setIsAddDialogOpen(false);
            resetForm();
            loadCategories();
        } catch (error) {
            console.error('Error adding category:', error);
            toast({
                title: 'Error',
                description: 'Gagal menambahkan kategori',
                variant: 'destructive',
            });
        }
    };

    const handleEdit = async () => {
        try {
            if (!selectedCategory || !selectedCategory.id) return;

            await categoriesService.update(selectedCategory.id, formData);

            toast({
                title: 'Berhasil',
                description: 'Kategori berhasil diperbarui',
            });

            setIsEditDialogOpen(false);
            setSelectedCategory(null);
            resetForm();
            loadCategories();
        } catch (error) {
            console.error('Error updating category:', error);
            toast({
                title: 'Error',
                description: 'Gagal memperbarui kategori',
                variant: 'destructive',
            });
        }
    };

    const handleDelete = async (id: string, productCount?: number) => {
        if (productCount && productCount > 0) {
            toast({
                title: 'Tidak dapat menghapus',
                description: `Kategori ini masih memiliki ${productCount} produk. Hapus produk terlebih dahulu.`,
                variant: 'destructive',
            });
            return;
        }

        if (!confirm('Apakah Anda yakin ingin menghapus kategori ini?')) return;

        try {
            await categoriesService.delete(id);
            toast({
                title: 'Berhasil',
                description: 'Kategori berhasil dihapus',
            });
            loadCategories();
        } catch (error) {
            console.error('Error deleting category:', error);
            toast({
                title: 'Error',
                description: 'Gagal menghapus kategori',
                variant: 'destructive',
            });
        }
    };

    const openEditDialog = (category: Category) => {
        setSelectedCategory(category);
        setFormData({
            name: category.name,
            icon: category.icon || '🍜',
            color: category.color || '#FF6B35',
        });
        setIsEditDialogOpen(true);
    };

    const resetForm = () => {
        setFormData({
            name: '',
            icon: '🍜',
            color: '#FF6B35',
        });
    };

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
                    <Button onClick={() => setIsAddDialogOpen(true)}>
                        <Plus className="mr-2 h-4 w-4" />
                        Tambah Kategori
                    </Button>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Tambah Kategori Baru</DialogTitle>
                            <DialogDescription>
                                Buat kategori baru untuk mengelompokkan produk.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="catName">Nama Kategori *</Label>
                                <Input
                                    id="catName"
                                    placeholder="Contoh: Makanan Ringan"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Icon</Label>
                                <div className="grid grid-cols-8 gap-2">
                                    {defaultEmojis.map((emoji, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            className={`p-3 text-2xl border rounded-md hover:bg-muted transition-colors ${formData.icon === emoji ? 'bg-primary/10 border-primary' : ''
                                                }`}
                                            onClick={() => setFormData({ ...formData, icon: emoji })}
                                        >
                                            {emoji}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label>Warna</Label>
                                <div className="grid grid-cols-8 gap-2">
                                    {defaultColors.map((color, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            className={`h-10 rounded-md border-2 transition-all ${formData.color === color ? 'border-foreground scale-110' : 'border-transparent'
                                                }`}
                                            style={{ backgroundColor: color }}
                                            onClick={() => setFormData({ ...formData, color })}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setIsAddDialogOpen(false);
                                    resetForm();
                                }}
                            >
                                Batal
                            </Button>
                            <Button onClick={handleSubmit}>Simpan</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* Edit Dialog */}
                <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Edit Kategori</DialogTitle>
                            <DialogDescription>
                                Ubah informasi kategori.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="edit-catName">Nama Kategori *</Label>
                                <Input
                                    id="edit-catName"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Icon</Label>
                                <div className="grid grid-cols-8 gap-2">
                                    {defaultEmojis.map((emoji, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            className={`p-3 text-2xl border rounded-md hover:bg-muted transition-colors ${formData.icon === emoji ? 'bg-primary/10 border-primary' : ''
                                                }`}
                                            onClick={() => setFormData({ ...formData, icon: emoji })}
                                        >
                                            {emoji}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label>Warna</Label>
                                <div className="grid grid-cols-8 gap-2">
                                    {defaultColors.map((color, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            className={`h-10 rounded-md border-2 transition-all ${formData.color === color ? 'border-foreground scale-110' : 'border-transparent'
                                                }`}
                                            style={{ backgroundColor: color }}
                                            onClick={() => setFormData({ ...formData, color })}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setIsEditDialogOpen(false);
                                    setSelectedCategory(null);
                                    resetForm();
                                }}
                            >
                                Batal
                            </Button>
                            <Button onClick={handleEdit}>Simpan Perubahan</Button>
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
            {loading ? (
                <div className="p-8 text-center text-muted-foreground">
                    Memuat data...
                </div>
            ) : filteredCategories.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                    {searchQuery ? 'Kategori tidak ditemukan' : 'Belum ada kategori. Tambahkan kategori pertama Anda!'}
                </div>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredCategories.map((category) => (
                        <Card
                            key={category.id}
                            className="relative overflow-hidden transition-shadow hover:shadow-md"
                        >
                            <div
                                className="absolute left-0 top-0 h-full w-1"
                                style={{ backgroundColor: category.color || '#FF6B35' }}
                            />
                            <CardHeader className="flex flex-row items-start justify-between pb-2">
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">{category.icon || '📦'}</span>
                                    <div>
                                        <CardTitle className="text-base">{category.name}</CardTitle>
                                    </div>
                                </div>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem onClick={() => openEditDialog(category)}>
                                            <Edit className="mr-2 h-4 w-4" />
                                            Edit
                                        </DropdownMenuItem>
                                        <DropdownMenuItem
                                            className="text-destructive"
                                            onClick={() => category.id && handleDelete(category.id, category.productCount)}
                                        >
                                            <Trash2 className="mr-2 h-4 w-4" />
                                            Hapus
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Package className="h-4 w-4" />
                                    <span>{category.productCount || 0} produk</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
