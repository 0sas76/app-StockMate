'use client';

import { useState, useEffect } from 'react';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Shield, ShieldCheck, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { staffService, Staff } from '@/lib/firestore-services';
import { useToast } from '@/hooks/use-toast';

const roleLabels: Record<string, string> = {
    owner: 'Pemilik',
    manager: 'Manager',
    cashier: 'Kasir',
    warehouse: 'Gudang',
};

export default function StaffPage() {
    const [staff, setStaff] = useState<Staff[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        role: 'cashier' as Staff['role'],
    });

    useEffect(() => {
        loadStaff();
    }, []);

    const loadStaff = async () => {
        try {
            setLoading(true);
            const data = await staffService.getAll();
            setStaff(data);
        } catch (error) {
            console.error('Error loading staff:', error);
            toast({
                title: 'Error',
                description: 'Gagal memuat data staff',
                variant: 'destructive',
            });
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async () => {
        try {
            if (!formData.name || !formData.email) {
                toast({
                    title: 'Error',
                    description: 'Nama dan email wajib diisi',
                    variant: 'destructive',
                });
                return;
            }

            await staffService.add({
                ...formData,
                status: 'active',
            });

            toast({
                title: 'Berhasil',
                description: 'Staff berhasil ditambahkan',
            });

            setIsAddDialogOpen(false);
            resetForm();
            loadStaff();
        } catch (error) {
            console.error('Error adding staff:', error);
            toast({
                title: 'Error',
                description: 'Gagal menambahkan staff',
                variant: 'destructive',
            });
        }
    };

    const handleEdit = async () => {
        try {
            if (!selectedStaff || !selectedStaff.id) return;

            await staffService.update(selectedStaff.id, formData);

            toast({
                title: 'Berhasil',
                description: 'Data staff berhasil diperbarui',
            });

            setIsEditDialogOpen(false);
            setSelectedStaff(null);
            resetForm();
            loadStaff();
        } catch (error) {
            console.error('Error updating staff:', error);
            toast({
                title: 'Error',
                description: 'Gagal memperbarui data staff',
                variant: 'destructive',
            });
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Apakah Anda yakin ingin menghapus staff ini?')) return;

        try {
            await staffService.delete(id);
            toast({
                title: 'Berhasil',
                description: 'Staff berhasil dihapus',
            });
            loadStaff();
        } catch (error) {
            console.error('Error deleting staff:', error);
            toast({
                title: 'Error',
                description: 'Gagal menghapus staff',
                variant: 'destructive',
            });
        }
    };

    const openEditDialog = (staffMember: Staff) => {
        setSelectedStaff(staffMember);
        setFormData({
            name: staffMember.name,
            email: staffMember.email,
            phone: staffMember.phone,
            role: staffMember.role,
        });
        setIsEditDialogOpen(true);
    };

    const resetForm = () => {
        setFormData({
            name: '',
            email: '',
            phone: '',
            role: 'cashier',
        });
    };

    const filteredStaff = staff.filter(
        (s) =>
            s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const stats = {
        total: staff.length,
        active: staff.filter((s) => s.status === 'active').length,
        inactive: staff.filter((s) => s.status === 'inactive').length,
    };

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Staff</h1>
                    <p className="text-muted-foreground">
                        Kelola akun staff dan hak akses
                    </p>
                </div>
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <Button onClick={() => setIsAddDialogOpen(true)}>
                        <Plus className="mr-2 h-4 w-4" />
                        Tambah Staff
                    </Button>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Tambah Staff Baru</DialogTitle>
                            <DialogDescription>
                                Tambahkan staff baru untuk toko Anda.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="staffName">Nama Lengkap *</Label>
                                <Input
                                    id="staffName"
                                    placeholder="Nama staff"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="staffEmail">Email *</Label>
                                <Input
                                    id="staffEmail"
                                    type="email"
                                    placeholder="email@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="staffPhone">Nomor Telepon</Label>
                                <Input
                                    id="staffPhone"
                                    placeholder="+62..."
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="staffRole">Role *</Label>
                                <Select
                                    value={formData.role}
                                    onValueChange={(value) => setFormData({ ...formData, role: value as Staff['role'] })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pilih role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {Object.entries(roleLabels).map(([value, label]) => (
                                            <SelectItem key={value} value={value}>
                                                {label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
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
                            <Button onClick={handleSubmit}>
                                Simpan
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* Edit Dialog */}
                <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Edit Staff</DialogTitle>
                            <DialogDescription>
                                Ubah informasi staff.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="edit-staffName">Nama Lengkap *</Label>
                                <Input
                                    id="edit-staffName"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="edit-staffEmail">Email *</Label>
                                <Input
                                    id="edit-staffEmail"
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="edit-staffPhone">Nomor Telepon</Label>
                                <Input
                                    id="edit-staffPhone"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="edit-staffRole">Role *</Label>
                                <Select
                                    value={formData.role}
                                    onValueChange={(value) => setFormData({ ...formData, role: value as Staff['role'] })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pilih role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {Object.entries(roleLabels).map(([value, label]) => (
                                            <SelectItem key={value} value={value}>
                                                {label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setIsEditDialogOpen(false);
                                    setSelectedStaff(null);
                                    resetForm();
                                }}
                            >
                                Batal
                            </Button>
                            <Button onClick={handleEdit}>
                                Simpan Perubahan
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Staff
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.total}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Aktif
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                            {stats.active}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Nonaktif
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-muted-foreground">
                            {stats.inactive}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Search */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder="Cari nama atau email..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Staff Grid */}
            {loading ? (
                <div className="p-8 text-center text-muted-foreground">
                    Memuat data...
                </div>
            ) : filteredStaff.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                    {searchQuery ? 'Staff tidak ditemukan' : 'Belum ada staff. Tambahkan staff pertama Anda!'}
                </div>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {filteredStaff.map((staffMember) => {
                        const initials = staffMember.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')
                            .toUpperCase()
                            .slice(0, 2);

                        return (
                            <Card
                                key={staffMember.id}
                                className={staffMember.status === 'inactive' ? 'opacity-60' : ''}
                            >
                                <CardContent className="pt-6">
                                    <div className="flex items-start justify-between">
                                        <div className="flex gap-4">
                                            <Avatar className="h-12 w-12">
                                                <AvatarImage src={undefined} />
                                                <AvatarFallback className="bg-primary text-primary-foreground">
                                                    {initials}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <h3 className="font-semibold">{staffMember.name}</h3>
                                                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                                    {staffMember.role === 'owner' ? (
                                                        <ShieldCheck className="h-3 w-3" />
                                                    ) : (
                                                        <Shield className="h-3 w-3" />
                                                    )}
                                                    <span>{roleLabels[staffMember.role]}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={() => openEditDialog(staffMember)}>
                                                    <Edit className="mr-2 h-4 w-4" />
                                                    Edit
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    className="text-destructive"
                                                    onClick={() => staffMember.id && handleDelete(staffMember.id)}
                                                >
                                                    <Trash2 className="mr-2 h-4 w-4" />
                                                    Hapus
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>

                                    <div className="mt-4 space-y-2 text-sm">
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Mail className="h-4 w-4" />
                                            <span className="truncate">{staffMember.email}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Phone className="h-4 w-4" />
                                            <span>{staffMember.phone}</span>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between">
                                        <Badge variant={staffMember.status === 'active' ? 'default' : 'secondary'}>
                                            {staffMember.status === 'active' ? 'Aktif' : 'Nonaktif'}
                                        </Badge>
                                        {staffMember.lastLogin && (
                                            <span className="text-xs text-muted-foreground">
                                                Login: {new Date(staffMember.lastLogin.toDate()).toLocaleDateString('id-ID')}
                                            </span>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
